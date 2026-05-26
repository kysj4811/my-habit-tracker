# 1. Nginx(웹 서버)의 가벼운 버전을 가져옵니다.
FROM nginx:alpine

# 2. 내가 만든 html, css, js 파일들을 Nginx가 인식하는 폴더로 복사합니다.
COPY . /usr/share/nginx/html

# 3. 80번 포트(웹 기본 포트)를 열어줍니다.
EXPOSE 80