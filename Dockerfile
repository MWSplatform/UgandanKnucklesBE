FROM --platform=linux/amd64 node:18.4.0

WORKDIR /app

COPY ["package.json", "package-lock.json*", "./"]


RUN npm install --legacy-peer-deps

# RUN npm install

COPY . .

RUN npm run build

CMD [ "node", "build/index.js" ]