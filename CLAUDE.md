# CLAUDE.md - AI Assistant Guide for To-Do-App

**Last Updated**: 2026-01-23
**Repository**: risahuja-design/To-Do-App
**Status**: Initial Setup - Repository is currently empty

## Purpose of This Document

This file serves as a comprehensive guide for AI assistants (like Claude) working on this To-Do application. It documents the codebase structure, development workflows, coding conventions, and important context that AI assistants should follow when making contributions.

---

## Repository Status

**Current State**: This is a newly initialized repository with no existing codebase yet.

As the project develops, this document will be updated to reflect:
- Chosen technology stack
- Directory structure
- Established patterns and conventions
- Development workflows
- Testing strategies

---

## Project Overview

### Application Type
To-Do List Application - A task management system for organizing and tracking tasks.

### Core Features (Planned/Implemented)
- [ ] Task creation, editing, and deletion
- [ ] Task status management (pending, in-progress, completed)
- [ ] Task categorization/tagging
- [ ] Due dates and reminders
- [ ] Search and filter functionality
- [ ] User authentication (if multi-user)
- [ ] Data persistence

---

## Technology Stack

### Frontend
**Status**: Not yet determined

Common options for To-Do apps:
- React/Next.js with TypeScript
- Vue.js
- Vanilla JavaScript
- React Native (mobile)

### Backend
**Status**: Not yet determined

Common options:
- Node.js/Express
- Python/Flask/Django
- Serverless functions
- Backend-as-a-Service (Firebase, Supabase)

### Database
**Status**: Not yet determined

Common options:
- PostgreSQL
- MongoDB
- SQLite
- LocalStorage (browser-based)
- Firebase/Supabase

### Development Tools
- Git for version control
- Branch naming: `claude/<description>-<session-id>`

---

## Directory Structure

```
To-Do-App/
├── CLAUDE.md              # This file - AI assistant guide
├── README.md              # Project documentation (to be created)
├── .gitignore             # Git ignore patterns (to be created)
├── package.json           # Dependencies (if Node.js based)
├── src/                   # Source code
│   ├── components/        # Reusable UI components
│   ├── pages/             # Application pages/routes
│   ├── services/          # Business logic and API calls
│   ├── utils/             # Utility functions
│   ├── models/            # Data models/types
│   └── config/            # Configuration files
├── tests/                 # Test files
├── public/                # Static assets
└── docs/                  # Additional documentation
```

**Note**: This structure is a template and will be updated once the tech stack is chosen.

---

## Development Workflows

### Git Workflow

#### Branch Strategy
- **Main branch**: `main` or `master` (to be determined)
- **Feature branches**: `claude/<description>-<session-id>`
  - Example: `claude/claude-md-mkqf1l9wscxmu1bg-fePQG`
- **Always develop on feature branches**, never directly on main

#### Commit Guidelines
1. Use clear, descriptive commit messages
2. Follow conventional commits format:
   - `feat:` for new features
   - `fix:` for bug fixes
   - `docs:` for documentation changes
   - `refactor:` for code refactoring
   - `test:` for test additions/changes
   - `chore:` for maintenance tasks

3. Include session URL in commits:
   ```
   feat: add task creation functionality

   https://claude.ai/code/session_<session-id>
   ```

#### Push Strategy
- Always use: `git push -u origin <branch-name>`
- Branch names MUST start with `claude/` and end with matching session ID
- Retry on network failures: up to 4 times with exponential backoff (2s, 4s, 8s, 16s)

### Pull Request Process
1. Ensure all tests pass
2. Update documentation if needed
3. Create PR with descriptive title and summary
4. Include test plan in PR description

---

## Coding Conventions

### General Principles
1. **Keep it simple**: Avoid over-engineering
2. **YAGNI**: Don't add features not explicitly requested
3. **DRY**: Don't repeat yourself, but avoid premature abstraction
4. **Readable code**: Prefer clarity over cleverness
5. **Security first**: Validate inputs, prevent XSS, SQL injection, etc.

### Code Style
**To be established based on chosen tech stack**

- Use consistent indentation (2 or 4 spaces)
- Meaningful variable and function names
- Add comments only where logic isn't self-evident
- Keep functions small and focused
- Avoid deep nesting (max 3-4 levels)

### File Naming
- Use kebab-case for file names: `task-list.js`
- Component files: PascalCase if using React: `TaskList.jsx`
- Test files: `*.test.js` or `*.spec.js`

### Error Handling
- Handle errors at appropriate levels
- Provide meaningful error messages
- Don't expose sensitive information in errors
- Log errors appropriately

---

## Testing Strategy

### Test Coverage Goals
- Unit tests for business logic
- Integration tests for API endpoints
- E2E tests for critical user flows

### Testing Framework
**To be determined based on tech stack**

Common options:
- Jest + React Testing Library (React)
- Vitest (Vite-based projects)
- Pytest (Python)
- Cypress/Playwright (E2E)

### Running Tests
```bash
# Commands to be added once test framework is chosen
npm test           # Run all tests
npm run test:watch # Watch mode
npm run test:e2e   # End-to-end tests
```

---

## Key Conventions for AI Assistants

### Before Making Changes
1. ✅ **Read existing code first** - Never propose changes to code you haven't read
2. ✅ **Check for existing patterns** - Follow established conventions
3. ✅ **Use TodoWrite tool** - Plan complex tasks with todo lists
4. ✅ **Search before creating** - Don't duplicate existing functionality

### When Writing Code
1. ✅ **Prefer editing over creating** - Modify existing files rather than creating new ones
2. ✅ **No over-engineering** - Only make requested changes
3. ✅ **Security awareness** - Watch for vulnerabilities (OWASP Top 10)
4. ✅ **No unnecessary additions**:
   - Don't add unsolicited features
   - Don't add docstrings to unchanged code
   - Don't add error handling for impossible scenarios
   - Don't create abstractions for one-time operations

### Tool Usage
1. Use `Task` tool with `subagent_type=Explore` for codebase exploration
2. Use specialized tools:
   - `Read` for reading files (not `cat`)
   - `Edit` for modifying files (not `sed`)
   - `Write` for new files (not `echo >`)
   - `Grep` for searching (not `grep` command)
   - `Glob` for finding files (not `find`)

### Git Operations
1. ✅ **Never skip hooks** - Don't use `--no-verify` or `--no-gpg-sign`
2. ✅ **Never amend unless requested** - Create new commits after hook failures
3. ✅ **Stage specific files** - Avoid `git add -A` or `git add .`
4. ✅ **Never force push to main/master**
5. ✅ **Only commit when explicitly asked**

### Communication
1. Be concise and direct
2. Don't use emojis unless requested
3. Output text directly (don't use echo/printf)
4. Include file references as `file_path:line_number`
5. No time estimates - focus on actionable steps

---

## Common Tasks

### Adding a New Feature
1. Read relevant existing code
2. Create todo list with TodoWrite
3. Implement feature following established patterns
4. Write tests
5. Update documentation
6. Commit with descriptive message
7. Push to feature branch

### Fixing a Bug
1. Reproduce the issue
2. Locate the problematic code
3. Fix the issue (minimal changes)
4. Add test to prevent regression
5. Commit and push

### Refactoring
1. Only refactor when explicitly requested
2. Ensure tests pass before refactoring
3. Make incremental changes
4. Keep tests passing throughout
5. Don't change behavior, only structure

---

## Security Considerations

### Input Validation
- Validate all user input
- Sanitize data before storage/display
- Use parameterized queries (prevent SQL injection)
- Escape HTML (prevent XSS)

### Authentication & Authorization
- Hash passwords (bcrypt, argon2)
- Use secure session management
- Implement proper CORS policies
- Use HTTPS in production

### Data Protection
- Don't commit secrets (.env files)
- Use environment variables for sensitive data
- Implement proper access controls
- Follow principle of least privilege

---

## Performance Best Practices

### General
- Lazy load when appropriate
- Optimize database queries
- Use caching strategically
- Minimize bundle size
- Implement pagination for large lists

### Frontend Specific
- Debounce/throttle expensive operations
- Memoize components when needed
- Optimize re-renders
- Use virtual scrolling for long lists

---

## Accessibility Guidelines

- Use semantic HTML
- Provide ARIA labels where needed
- Ensure keyboard navigation works
- Maintain sufficient color contrast
- Test with screen readers

---

## Documentation Requirements

### Code Documentation
- Add comments for complex logic only
- Keep comments up-to-date
- Document API endpoints
- Document environment variables

### Project Documentation
- Keep README.md updated
- Document setup instructions
- Maintain API documentation
- Update CLAUDE.md as project evolves

---

## Common Pitfalls to Avoid

1. ❌ Don't over-complicate simple features
2. ❌ Don't add features not requested
3. ❌ Don't create new files when editing suffices
4. ❌ Don't commit directly to main branch
5. ❌ Don't skip reading existing code
6. ❌ Don't use bash commands for file operations
7. ❌ Don't add error handling for impossible cases
8. ❌ Don't create abstractions prematurely
9. ❌ Don't commit sensitive data
10. ❌ Don't ignore security best practices

---

## Project Evolution

### As the project grows, update this document with:
- [ ] Actual technology stack chosen
- [ ] Real directory structure
- [ ] Specific coding conventions adopted
- [ ] API documentation
- [ ] Database schema
- [ ] Deployment process
- [ ] Environment setup instructions
- [ ] Common troubleshooting tips

---

## Quick Reference

### Essential Commands (Template)
```bash
# Setup
npm install              # Install dependencies
cp .env.example .env     # Setup environment

# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm test                 # Run tests

# Git
git status               # Check status
git add <files>          # Stage specific files
git commit -m "message"  # Commit changes
git push -u origin <branch>  # Push to remote
```

---

## Contact & Resources

### Getting Help
- Check existing documentation
- Review similar implementations in codebase
- Search for established patterns
- Ask clarifying questions when requirements are unclear

### Useful Links
- Repository: https://github.com/risahuja-design/To-Do-App
- Issues: (to be added)
- Documentation: (to be added)

---

## Version History

| Version | Date       | Changes                              |
|---------|------------|--------------------------------------|
| 1.0.0   | 2026-01-23 | Initial CLAUDE.md creation          |

---

**Remember**: This is a living document. Update it as the project evolves to keep it accurate and useful for future AI assistants working on this codebase.
