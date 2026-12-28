package app.dayisle.android

import android.graphics.Bitmap
import android.opengl.EGL14
import android.opengl.EGLConfig
import android.opengl.EGLExt
import android.opengl.GLES20
import android.opengl.GLUtils
import android.view.Surface
import java.io.Closeable
import java.nio.ByteBuffer
import java.nio.ByteOrder

/** A private encoder context. Upload Android Canvas pixels without guessing the
 * vendor's YUV stride or chroma order, and supply real media time, not wall time. */
internal class MovieSurface : Closeable {
    private val display = EGL14.eglGetDisplay(EGL14.EGL_DEFAULT_DISPLAY)
    private var context = EGL14.EGL_NO_CONTEXT
    private var window = EGL14.EGL_NO_SURFACE
    private var program = 0
    private val texture = IntArray(1)
    private val strip = ByteBuffer.allocateDirect(16 * 4).order(ByteOrder.nativeOrder()).asFloatBuffer().apply {
        put(floatArrayOf(-1f,-1f, 0f,1f,  1f,-1f, 1f,1f,  -1f,1f, 0f,0f,  1f,1f, 1f,0f))
        position(0)
    }

    fun attach(input: Surface, width: Int, height: Int) {
        check(display != EGL14.EGL_NO_DISPLAY)
        val version = IntArray(2)
        check(EGL14.eglInitialize(display, version, 0, version, 1))
        val config = arrayOfNulls<EGLConfig>(1)
        val attributes = intArrayOf(
            EGL14.EGL_RED_SIZE, 8, EGL14.EGL_GREEN_SIZE, 8, EGL14.EGL_BLUE_SIZE, 8,
            EGL14.EGL_RENDERABLE_TYPE, EGL14.EGL_OPENGL_ES2_BIT, EGL14.EGL_SURFACE_TYPE, EGL14.EGL_WINDOW_BIT,
            EGLExt.EGL_RECORDABLE_ANDROID, 1, EGL14.EGL_NONE
        )
        check(EGL14.eglChooseConfig(display, attributes, 0, config, 0, 1, IntArray(1), 0))
        val format = checkNotNull(config.first())
        context = EGL14.eglCreateContext(display, format, EGL14.EGL_NO_CONTEXT,
            intArrayOf(EGL14.EGL_CONTEXT_CLIENT_VERSION, 2, EGL14.EGL_NONE), 0)
        check(context != EGL14.EGL_NO_CONTEXT)
        window = EGL14.eglCreateWindowSurface(display, format, input, intArrayOf(EGL14.EGL_NONE), 0)
        check(window != EGL14.EGL_NO_SURFACE)
        check(EGL14.eglMakeCurrent(display, window, window, context))
        GLES20.glViewport(0, 0, width, height)
        program = GLES20.glCreateProgram()
        shader(GLES20.GL_VERTEX_SHADER, """
            attribute vec4 point;
            varying vec2 uv;
            void main() {
                gl_Position = vec4(point.xy, 0.0, 1.0);
                uv = point.zw;
            }
        """)
        shader(GLES20.GL_FRAGMENT_SHADER, """
            precision mediump float;
            uniform sampler2D image;
            varying vec2 uv;
            void main() { gl_FragColor = texture2D(image, uv); }
        """)
        GLES20.glLinkProgram(program)
        val linked = IntArray(1)
        GLES20.glGetProgramiv(program, GLES20.GL_LINK_STATUS, linked, 0)
        check(linked[0] != 0)
        GLES20.glUseProgram(program)
        val point = GLES20.glGetAttribLocation(program, "point")
        GLES20.glVertexAttribPointer(point, 4, GLES20.GL_FLOAT, false, 0, strip)
        GLES20.glEnableVertexAttribArray(point)
        GLES20.glGenTextures(1, texture, 0)
        GLES20.glActiveTexture(GLES20.GL_TEXTURE0)
        GLES20.glBindTexture(GLES20.GL_TEXTURE_2D, texture[0])
        GLES20.glTexParameteri(GLES20.GL_TEXTURE_2D, GLES20.GL_TEXTURE_MIN_FILTER, GLES20.GL_LINEAR)
        GLES20.glTexParameteri(GLES20.GL_TEXTURE_2D, GLES20.GL_TEXTURE_MAG_FILTER, GLES20.GL_LINEAR)
        GLES20.glTexParameteri(GLES20.GL_TEXTURE_2D, GLES20.GL_TEXTURE_WRAP_S, GLES20.GL_CLAMP_TO_EDGE)
        GLES20.glTexParameteri(GLES20.GL_TEXTURE_2D, GLES20.GL_TEXTURE_WRAP_T, GLES20.GL_CLAMP_TO_EDGE)
        GLES20.glTexImage2D(GLES20.GL_TEXTURE_2D, 0, GLES20.GL_RGBA, width, height, 0,
            GLES20.GL_RGBA, GLES20.GL_UNSIGNED_BYTE, null)
        GLES20.glUniform1i(GLES20.glGetUniformLocation(program, "image"), 0)
        check(GLES20.glGetError() == GLES20.GL_NO_ERROR)
    }

    private fun shader(kind: Int, source: String) {
        val id = GLES20.glCreateShader(kind)
        try {
            GLES20.glShaderSource(id, source)
            GLES20.glCompileShader(id)
            val status = IntArray(1)
            GLES20.glGetShaderiv(id, GLES20.GL_COMPILE_STATUS, status, 0)
            check(status[0] != 0)
            GLES20.glAttachShader(program, id)
        } finally {
            GLES20.glDeleteShader(id)
        }
    }

    fun submit(image: Bitmap, timestampNs: Long) {
        GLUtils.texSubImage2D(GLES20.GL_TEXTURE_2D, 0, 0, 0, image)
        GLES20.glDrawArrays(GLES20.GL_TRIANGLE_STRIP, 0, 4)
        check(GLES20.glGetError() == GLES20.GL_NO_ERROR)
        check(EGLExt.eglPresentationTimeANDROID(display, window, timestampNs))
        check(EGL14.eglSwapBuffers(display, window))
    }

    override fun close() {
        if (display == EGL14.EGL_NO_DISPLAY) return
        if (context != EGL14.EGL_NO_CONTEXT && EGL14.eglGetCurrentContext() == context) {
            if (program != 0) GLES20.glDeleteProgram(program)
            if (texture[0] != 0) GLES20.glDeleteTextures(1, texture, 0)
            EGL14.eglMakeCurrent(display, EGL14.EGL_NO_SURFACE, EGL14.EGL_NO_SURFACE, EGL14.EGL_NO_CONTEXT)
        }
        if (window != EGL14.EGL_NO_SURFACE) EGL14.eglDestroySurface(display, window)
        if (context != EGL14.EGL_NO_CONTEXT) EGL14.eglDestroyContext(display, context)
        EGL14.eglReleaseThread()
        EGL14.eglTerminate(display)
    }
}
