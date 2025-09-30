# 🛒 User Orders — Angular 20 + NgRx + Angular Material

An interview-ready Angular project built with **best practices of Angular 20 and NgRx 18+**.  
It demonstrates state management, CRUD operations, persistence, selectors, and UI with Angular Material.

---

## ✨ Features

- **Angular 20** with **standalone components** (no `NgModule`).
- **NgRx Store + Entity + Effects**
  - Users slice (Entity adapter, CRUD, selection).
  - Orders slice (Entity adapter).
  - Derived selectors:
    - selected user
    - selected user’s orders
    - `{ userName, totalOrdersAmount }`
  - Proper **request cancellation** with `switchMap`.
- **Persistence**  
  State is persisted in `localStorage` via a custom persistence effect.
- **Angular Material** for UI:
  - Chips for users list.
  - Forms for add/update user.
  - Buttons & icons for clear, delete, add order.
- **Mocks** (no backend required):
  - `src/assets/mocks/users.json`
  - `src/assets/mocks/orders.json`
- **Environment config**:
  ```ts
  export const environment = {
    production: false,
    usersUrl: "assets/mocks/users.json",
    ordersUrl: "assets/mocks/orders.json",
  };
  ```

📂 Project Structure
src/app/
users/
components/
user-orders/ # Manage existing users & orders
add-user/ # Form to create new user
user-name/ # Display selected user name
user-total/ # Display total order amount
store/
users.actions.ts
users.reducer.ts
users.selectors.ts
orders.reducer.ts
persist-subscribe.effects.ts
persistence.service.ts
user.service.ts # Loads mocks via HttpClient
assets/mocks/
users.json
orders.json
environments/
environment.ts

🚀 Getting Started
Prerequisites

Node.js 18+

npm 9+

Install dependencies
npm install

Run development server
npm start

# App runs at http://localhost:4200

Build for production
npm run build

🧭 How It Works

Users are loaded from assets/mocks/users.json via UserService and stored in NgRx Entity.

Orders are loaded similarly.

The user can:

Select a user (chip click).

Rename selected user.

Remove selected user.

Add a new user (via form).

Add orders (+25) to selected user.

Selectors calculate user details and total order amount.

Persistence effect writes the store slice into localStorage and reloads on refresh, so changes survive page reloads.

🧩 Tech Stack

Angular 20

NgRx 18

Angular Material

RxJS
