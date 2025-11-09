# Minimalistic Blog

This is a minimalistic blog website built with Node.js and Express. The project features several sections including an About page, a "Learning Publicly" section, a Projects section, a Funsies section, and a Blogs section. 

## Features

- **About Page**: Learn more about the purpose of this blog.
- **Learning Publicly**: A section dedicated to sharing knowledge and experiences.
- **Projects**: Showcase of various projects.
- **Funsies**: A light-hearted section for fun content.
- **Blogs**: A collection of blog posts.

## Technologies Used

- Node.js
- Express
- EJS (Embedded JavaScript templating)
- CSS for styling

## Setup Instructions

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd minimalistic-blog
   ```

3. Install the dependencies:
   ```
   npm install
   ```

4. Start the server:
   ```
   npm start
   ```

5. Open your browser and go to `http://localhost:3000` to view the website.

## Directory Structure

```
minimalistic-blog
├── src
│   ├── server.js
│   ├── routes
│   │   ├── index.js
│   │   ├── about.js
│   │   ├── learning.js
│   │   ├── projects.js
│   │   ├── funsies.js
│   │   └── blogs.js
│   ├── views
│   │   ├── layout.ejs
│   │   ├── about.ejs
│   │   ├── learning.ejs
│   │   ├── projects.ejs
│   │   ├── funsies.ejs
│   │   └── blogs.ejs
│   └── public
│       ├── css
│       │   └── style.css
│       └── js
│           └── main.js
├── package.json
└── README.md
```

## License

This project is licensed under the MIT License.