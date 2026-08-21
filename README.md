<<<<<<< HEAD
# Week 4 Tutorial - Angular Login App

Simple Angular front-end with Home, Login and Profile (Account) pages, styled with Bootstrap.

## Commands used

### 1. Create the app
```
ng new week4
```
(Answered: No to zoneless, CSS for stylesheet format, No to SSR)

### 2. Install dependencies
```
npm install bootstrap --save
```
Then added the following to the `styles` and `scripts` arrays in `angular.json`:
```json
"styles": [
  "node_modules/bootstrap/dist/css/bootstrap.min.css",
  "src/styles.css"
],
"scripts": [
  "node_modules/bootstrap/dist/js/bootstrap.bundle.min.js"
]
```

### 3. Generate new components
```
ng generate component home --standalone --skip-tests
ng generate component login --standalone --skip-tests
ng generate component profile --standalone --skip-tests
```

### 4. Serve the application
```
ng serve
```
Then browse to http://localhost:4200

## Week 5 additions

### Create the server
```
mkdir server
cd server
npm init -y
npm install express cors
npm install --save-dev nodemon
```

### Run the server
```
cd server
npm run dev
```
The API listens on http://localhost:3000 and exposes a single route:
`POST /api/auth` — accepts `{ email, password }`, checks against a hardcoded
array of `User` objects, and responds with the user's details (minus the
password) plus `valid: true`/`false`.

### Run both apps together
Two terminals are needed at the same time:
```
# terminal 1
cd server
npm run dev

# terminal 2
ng serve
```

### What was added on the Angular side
- Login now calls `POST /api/auth` via `HttpClient` instead of checking a
  hardcoded array in the component.
- On a successful login, the returned user (no password included) is saved
  to `localStorage` as a JSON string via `JSON.stringify`.
- The Profile page reads the user back out of `localStorage` in `ngOnInit`
  (`JSON.parse`), displays it in an editable form, and saves changes back
  to `localStorage` on submit.
- An `authGuard` on the `/profile` route redirects to `/login` if no user
  is currently stored.
- A "Log out" button in the nav clears `localStorage` and redirects to
  `/login`. It only appears when a user is logged in.
=======
# Week5
>>>>>>> 69a12c33511c34674f5766ffd8c3a00d875279fe
