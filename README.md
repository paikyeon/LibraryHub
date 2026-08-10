# LibraryHub

도서의 등록·검색·대출·반납을 관리하는 풀스택 웹 애플리케이션입니다. React 프런트엔드와 Spring Boot REST API를 분리해 구성했습니다.

## 주요 기능

- 회원가입 및 로그인
- 도서 등록, 수정, 삭제, 전체 조회
- 제목 기반 도서 검색
- 도서 대출 및 반납 상태 관리

## 기술 스택

| 영역 | 기술 |
| --- | --- |
| Frontend | React, Vite, React Router |
| Backend | Java 25, Spring Boot, Spring Data JPA, Gradle |
| Database | MySQL |

## 프로젝트 구조

```text
LibraryHub/
├── Library-F/       # React 프런트엔드
├── Library-B/       # Spring Boot 백엔드
├── .env.example     # 로컬 환경변수 예시
└── README.md
```

## 로컬 실행

### 1. 데이터베이스 설정

MySQL에 `librarydb` 데이터베이스를 생성합니다.

```sql
CREATE DATABASE librarydb;
```

환경변수를 설정합니다. 값은 [`.env.example`](.env.example)을 참고하세요. `.env` 파일은 Git에 포함되지 않습니다.

PowerShell 예시:

```powershell
$env:DB_URL = "jdbc:mysql://localhost:3306/librarydb"
$env:DB_USERNAME = "library_user"
$env:DB_PASSWORD = "your-password"
```

### 2. 백엔드 실행

JDK 25와 MySQL이 필요합니다.

```powershell
cd Library-B
.\gradlew.bat bootRun
```

API는 기본적으로 `http://localhost:8081`에서 실행됩니다.

### 3. 프런트엔드 실행

현재 LTS 버전의 Node.js가 필요합니다.

```powershell
cd Library-F
npm install
npm run dev
```

브라우저에서 Vite가 안내하는 주소(기본값 `http://localhost:5173`)를 엽니다.

## API 요약

| 목적 | 메서드 | 경로 |
| --- | --- | --- |
| 회원가입 | POST | `/users/signup` |
| 로그인 | POST | `/users/login` |
| 도서 목록 | GET | `/books` |
| 도서 검색 | GET | `/books/search?title={title}` |
| 도서 등록 | POST | `/books` |
| 도서 수정 / 삭제 | PUT / DELETE | `/books/{id}` |
| 대출 / 반납 | PUT | `/books/{id}/borrow`, `/books/{id}/return` |

## 개발 메모

이 프로젝트는 포트폴리오 목적의 학습 프로젝트입니다. 운영 환경에서는 비밀번호 암호화, 토큰 기반 인증, 권한 검사, 데이터베이스 마이그레이션과 테스트 자동화를 추가할 계획입니다.
