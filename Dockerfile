FROM node:16.14.2-bullseye AS development

WORKDIR /usr/src/app

COPY package*.json ./
COPY yarn.lock ./

RUN yarn install --frozen-lockfile --dev

RUN yarn global add @nestjs/cli

RUN yarn add glob rimraf

COPY . .

RUN yarn run test

RUN yarn run build

FROM node:16.14.2-bullseye AS production

WORKDIR /usr/src/app

COPY package*.json ./
COPY yarn.lock ./

RUN yarn install --frozen-lockfile

COPY . .

COPY --from=development /usr/src/app/dist ./dist

CMD ['node', 'dist/main']
