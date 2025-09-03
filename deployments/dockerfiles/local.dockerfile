FROM node:16.15.0-alpine3.14

WORKDIR /usr/src/app

COPY package.json ./
COPY yarn.lock ./

RUN yarn install --dev

RUN yarn global add @nestjs/cli

RUN yarn global add rimraf

COPY . .
