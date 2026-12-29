plugins { java }

dependencies {
    implementation(gradleApi())
}

// Use the exact same shape, color, timing and position curves as Canvas.
sourceSets.named("main") {
    java.srcDir("../motion/src/main/java")
}
