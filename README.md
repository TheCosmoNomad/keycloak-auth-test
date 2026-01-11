# keycloak-auth-test

### react-frontend

```shell
cd react-frontend
pnpm dev
```
http://localhost:5173

- Username: `testuser`
- Password: `password`

### keycloak

```shell
docker compose up -d
```

http://localhost:8080

- Username: `admin`
- Password: `admin`

### resource-server

```shell
cd resource-server
./mvnw spring-boot:run
```

