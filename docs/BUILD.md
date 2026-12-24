# Build APK
## GitHub (recommended, no Android Studio)
1. Create repo, push project
2. Actions -> build-apk.yml -> run / auto on push
3. Artifacts -> molverse-apk -> app-release.apk
4. Signed Release: push tag v1.0.0, set secrets ANDROID_KEYSTORE_BASE64, KEYSTORE_PASSWORD, KEY_ALIAS, KEY_PASSWORD
## Docker
`docker build -t molverse .` then `docker run --rm -v $PWD:/app molverse bash -c 'cd android && ./gradlew assembleRelease'`
## Install
`adb install app-release.apk` or copy to phone and tap.
