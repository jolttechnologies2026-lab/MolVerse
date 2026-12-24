FROM ubuntu:22.04
ENV DEBIAN_FRONTEND=noninteractive ANDROID_SDK_ROOT=/opt/android-sdk JAVA_HOME=/usr/lib/jvm/java-17-openjdk-amd64
RUN apt-get update && apt-get install -y curl git unzip openjdk-17-jdk nodejs npm python3
WORKDIR /app
COPY package.json ./
RUN npm install
COPY . .
