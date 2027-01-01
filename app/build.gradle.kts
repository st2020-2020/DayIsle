import java.util.Properties
import dayisle.WidgetVectors
import org.jetbrains.kotlin.gradle.dsl.JvmTarget

plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
    id("org.jetbrains.kotlin.plugin.compose")
}

android {
    namespace = "app.dayisle.android"
    compileSdk = 36
    sourceSets.getByName("main").java.srcDir("../motion/src/main/java")

    defaultConfig {
        applicationId = "app.dayisle.android"
        minSdk = 26
        targetSdk = 36
        versionCode = 12
        versionName = "1.8.1"
        testInstrumentationRunner = "androidx.test.runner.AndroidJUnitRunner"
        vectorDrawables.useSupportLibrary = true
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    androidResources { localeFilters += listOf("zh", "en") }
    buildFeatures {
        compose = true
        buildConfig = true
    }
    val signingFile = rootProject.file("signing.properties")
    if (signingFile.isFile) {
        val credentials = Properties().apply { signingFile.inputStream().use(::load) }
        signingConfigs.create("privateRelease") {
            storeFile = rootProject.file(credentials.getProperty("storeFile"))
            storePassword = credentials.getProperty("storePassword")
            keyAlias = credentials.getProperty("keyAlias")
            keyPassword = credentials.getProperty("keyPassword")
        }
    }
    buildTypes {
        debug { applicationIdSuffix = ".debug" }
        release {
            signingConfig = signingConfigs.findByName("privateRelease")
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"))
        }
    }
    packaging { resources.excludes += "/META-INF/{AL2.0,LGPL2.1}" }
}

val animationBook = rootProject.layout.projectDirectory.file("art/atlas/subject-book.js")
val artCatalog = layout.projectDirectory.file("src/main/java/app/dayisle/android/CoverCatalog.kt")
val widgetVectors = tasks.register<WidgetVectors>("generateWidgetVectors") {
    book.set(animationBook)
    catalog.set(artCatalog)
}
androidComponents.onVariants { variant ->
    variant.sources.res?.addGeneratedSourceDirectory(widgetVectors, WidgetVectors::getOutputDirectory)
}

kotlin {
    compilerOptions {
        jvmTarget.set(JvmTarget.JVM_17)
    }
}

dependencies {
    val compose = platform("androidx.compose:compose-bom:2025.09.01")
    implementation(compose)
    implementation("androidx.activity:activity-compose:1.11.0")
    implementation("androidx.lifecycle:lifecycle-runtime-compose:2.9.4")
    implementation("androidx.exifinterface:exifinterface:1.4.1")
    implementation("androidx.compose.ui:ui")
    implementation("androidx.compose.foundation:foundation")
    implementation("androidx.compose.material3:material3")
    implementation("cn.6tail:lunar:1.7.9")

    testImplementation("junit:junit:4.13.2")
    testImplementation("org.json:json:20250517")
    androidTestImplementation(compose)
    androidTestImplementation("androidx.compose.ui:ui-test-junit4")
    androidTestImplementation("androidx.test.ext:junit:1.3.0")
    androidTestImplementation("androidx.test:runner:1.7.0")
    debugImplementation("androidx.compose.ui:ui-test-manifest")
}
