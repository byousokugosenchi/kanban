# Jira-like Agile Task Management Web App

This is a full-stack web application for agile project management, similar to Jira. Users can create projects, manage tasks (issues), and track progress on a Kanban board.

## Getting Started

These instructions will get you a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

*   Node.js
*   npm
*   PostgreSQL

### Installing

1.  **Clone the repository**

    ```bash
    git clone https://github.com/your-username/jira-clone.git
    cd jira-clone
    ```

2.  **Install root dependencies**

    ```bash
    npm install
    ```

3.  **Install frontend dependencies**

    ```bash
    cd frontend
    npm install
    cd ..
    ```

4.  **Install backend dependencies**

    ```bash
    cd backend
    npm install
    cd ..
    ```

5.  **Set up the database**

    *   Create a PostgreSQL database.
    *   Create a `.env` file in the `backend` directory and add your database connection string:

        ```
        DATABASE_URL="postgresql://user:password@localhost:5432/your-database"
        ```

    *   Run the database migrations:

        ```bash
        cd backend
        npx prisma migrate dev
        ```

### Running the application

1.  **Start the backend server**

    ```bash
    cd backend
    npm run dev
    ```

2.  **Start the frontend server**

    ```bash
    cd frontend
    npm run dev
    ```

The frontend will be available at `http://localhost:3000`, and the backend will be available at `http://localhost:3001`.

## Built With

*   [Next.js](https://nextjs.org/) - The React framework for production
*   [Express](https://expressjs.com/) - Fast, unopinionated, minimalist web framework for Node.js
*   [Prisma](https://www.prisma.io/) - Next-generation ORM for Node.js and TypeScript
*   [PostgreSQL](https://www.postgresql.org/) - The world's most advanced open source relational database
*   [dnd-kit](https://dndkit.com/) - A modern, lightweight, performant, accessible and extensible drag & drop toolkit for React
*   [Tailwind CSS](https://tailwindcss.com/) - A utility-first CSS framework for rapidly building custom designs
