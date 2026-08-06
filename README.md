# tarot_site
바이브 코딩 연습으로 만들어본 타로 사이트
[추후 다른 환경에서 실행 시]
사전 설치 (한 번만)
JDK 17, Node.js, Docker Desktop, Git
실행 명령어

# 1. 클론
git clone https://github.com/yujin4sth00/tarot_site.git
cd tarot_site

# 2. MySQL 실행
docker compose up -d

# 3. Backend 실행 (터미널 1)
cd backend
./gradlew bootRun

# 4. Frontend 실행 (터미널 2, 새 터미널)
cd frontend
npm install
npm run dev
브라우저에서 npm run dev 실행 후 나오는 주소(http://localhost:5173) 접속하면 됩니다.

참고

Backend를 처음 실행할 때 카드 78장 데이터가 DB에 자동으로 채워집니다 (재실행 시 중복 시딩 안 됨)
Windows PowerShell에서 npm 관련 에러 나면: Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
