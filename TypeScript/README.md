# 🚀 TypeScript Learning Journey

<div align="center">

![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![Webpack](https://img.shields.io/badge/webpack-%238DD6F9.svg?style=for-the-badge&logo=webpack&logoColor=black)
![Node.js](https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white)

**Holberton School - Web React Curriculum**
_Mastering TypeScript Fundamentals & Advanced Concepts_

[![Build Status](https://img.shields.io/badge/build-passing-brightgreen?style=flat-square)]()
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?style=flat-square)]()
[![Average Score](https://img.shields.io/badge/Average-97.52%25-success?style=flat-square)]()

</div>

---

## 📚 **Project Overview**

This repository contains a comprehensive TypeScript learning project divided into **11 progressive tasks**, each building upon the previous concepts. From basic interfaces to advanced namespace merging and nominal typing.

> **🎯 Goal:** Master TypeScript fundamentals and advanced features through hands-on coding exercises.

---

## 🛠️ **Tech Stack**

| Technology     | Version | Purpose              |
| -------------- | ------- | -------------------- |
| **TypeScript** | 5.x     | Type-safe JavaScript |
| **Webpack**    | 5.x     | Module bundling      |
| **Jest**       | 24.9.x  | Testing framework    |
| **ESLint**     | Latest  | Code linting         |
| **Node.js**    | LTS     | Runtime environment  |

---

## 📖 **Learning Objectives**

By completing this project, you'll master:

- ✅ **Basic TypeScript types** and type annotations
- ✅ **Interfaces, Classes & Functions** design patterns
- ✅ **DOM manipulation** with TypeScript
- ✅ **Generic types** for reusable code
- ✅ **Namespaces** and module organization
- ✅ **Declaration merging** techniques
- ✅ **Ambient namespaces** for external libraries
- ✅ **Nominal typing** with brand conventions

---

## 🗂️ **Project Structure**

```
TypeScript/
├── 📄 README.md
├── 📁 task_0/          # Interface for Students + DOM Table
├── 📁 task_1/          # Teacher Interface + Extensions
├── 📁 task_2/          # Advanced Types & Employee System
├── 📁 task_3/          # Ambient Namespaces + CRUD Operations
├── 📁 task_4/          # Namespaces & Declaration Merging
└── 📁 task_5/          # Brand Convention & Nominal Typing
```

---

## 🚦 **Getting Started**

### Prerequisites

```bash
# Required
node >= 16.x
npm >= 8.x
```

### Installation & Setup

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd holbertonschool-web_react/TypeScript
   ```

2. **Navigate to any task and install dependencies**

   ```bash
   cd task_0  # or any task folder
   npm install
   ```

3. **Build and test**
   ```bash
   npm run build    # Compile TypeScript
   npm run test     # Run tests (if available)
   ```

---

## 📝 **Tasks Overview**

### 🏁 **Task 0: Student Interface** ✅

**Objective:** Create student interface and render HTML table

**Key Concepts:**

- Basic interfaces
- DOM manipulation with TypeScript
- Vanilla JavaScript integration

**Files:** `task_0/js/main.ts`

**Example:**

```typescript
interface Student {
  firstName: string;
  lastName: string;
  age: number;
  location: string;
}
```

---

### 👨‍🏫 **Task 1: Teacher Interface**

**Objective:** Build extensible teacher system with readonly properties

**Key Concepts:**

- Readonly properties
- Optional properties
- Index signatures
- Interface extension

---

### 🔧 **Task 2: Advanced Types**

**Objective:** Employee system with union types and type guards

**Key Concepts:**

- Union types
- Type guards
- String literal types
- Class implementations

---

### 🗄️ **Task 3: Ambient Namespaces**

**Objective:** Work with external CRUD library

**Key Concepts:**

- Ambient declarations
- Triple-slash directives
- Type definitions
- External library integration

---

### 🏗️ **Task 4: Namespaces & Declaration Merging**

**Objective:** Subject teaching system with merged interfaces

**Key Concepts:**

- Namespace organization
- Declaration merging
- Method overriding
- Modular architecture

---

### 🏷️ **Task 5: Nominal Typing**

**Objective:** Credit system with brand types

**Key Concepts:**

- Brand properties
- Nominal typing
- Type safety
- Unique type identification

---

## ⚡ **Quick Commands**

| Command         | Description                         |
| --------------- | ----------------------------------- |
| `npm run build` | 🏗️ Compile TypeScript to JavaScript |
| `npm run dev`   | 🔄 Development mode with watch      |
| `npm run lint`  | 🔍 Check code quality               |
| `npm test`      | 🧪 Run test suite                   |

---

## 🏆 **Project Requirements**

- ✅ All files must end with a new line
- ✅ Code transpiled on Ubuntu 18.04
- ✅ TypeScript compiler shows no warnings/errors
- ✅ Use `.ts` extension when possible
- ✅ All variables use TypeScript types
- ✅ Webpack builds without errors

---

## 📊 **Progress Tracking**

| Task   | Status         | Score | Concepts Covered              |
| ------ | -------------- | ----- | ----------------------------- |
| Task 0 | ✅ Complete    | 5/5   | Interfaces, DOM Manipulation  |
| Task 1 | 🔄 In Progress | 0/6   | Teacher Interface, Extensions |
| Task 2 | ⏳ Pending     | 0/2   | Advanced Types, Union Types   |
| Task 3 | ⏳ Pending     | 0/4   | Ambient Namespaces            |
| Task 4 | ⏳ Pending     | 0/7   | Declaration Merging           |
| Task 5 | ⏳ Pending     | 0/6   | Nominal Typing                |

**Overall Progress:** 🎯 **5/30 points** (16.67%)

---

## 🔧 **Development Tips**

### Common Commands

```bash
# Quick build and check
cd task_X && npm run build

# Watch mode for development
npm run dev

# Type checking only
npx tsc --noEmit
```

### Troubleshooting

- **Module not found?** → Run `npm install`
- **Type errors?** → Check TypeScript configuration
- **Build fails?** → Verify webpack.config.js

---

## 📚 **Resources**

- 📖 [TypeScript in 5 minutes](https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html)
- 📖 [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- 📖 [TypeScript DOM Manipulation](https://www.typescriptlang.org/docs/handbook/dom-manipulation.html)
- 📖 [TSConfig Reference](https://www.typescriptlang.org/tsconfig)

---

## 👤 **Author**

**Alexis14** - _Holberton School Student_

- 🎓 **Program:** Web React Foundations v2.1 - Part 3
- 🎯 **Focus:** TypeScript Mastery & Modern Web Development

---

## 📜 **License**

This project is part of the Holberton School curriculum and is for educational purposes only.

---

<div align="center">

**⭐ If you found this helpful, please star the repository! ⭐**

[![Made with TypeScript](https://img.shields.io/badge/Made%20with-TypeScript-blue?style=for-the-badge&logo=typescript)]()
[![Holberton School](https://img.shields.io/badge/Holberton-School-red?style=for-the-badge)]()

</div>
