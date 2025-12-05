Full Vercel deploy project — AI Multi-Image Mixer

Files:
- public/index.html   -> Frontend (upload image, prompt, call /api/generate)
- api/generate.js     -> Vercel Edge function that calls OpenAI Images Edits
- vercel.json         -> Vercel configuration for builds & routes

How to deploy:
1. Create a new GitHub repository and commit all files in this project (keep folder structure).
2. In Vercel, Import Project -> select your repo.
   - Vercel should detect the project. If it doesn't, choose "Other".
3. Set Environment Variable in Vercel Project Settings:
   - Key: OPENAI_API_KEY
   - Value: your OpenAI secret key (sk-...)
4. Deploy. After deploy, visit the provided domain.
5. Upload base image, enter prompt, click Generate.

Security:
- Do NOT commit your OPENAI_API_KEY to the repo. Always use Vercel Environment Variables.

Notes:
- The OpenAI Images Edits endpoint expects a base image. If you upload multiple images, the server currently uses the first one as the base. If you want server-side composition (merge images before sending), ask me and I will add code using Sharp to compose multiple files into one.
