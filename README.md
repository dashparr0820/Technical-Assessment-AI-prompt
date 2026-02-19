- **AI Prompt — Frontend Engineer Technical Assessment**

  A lightweight AI-integrated web app: enter a prompt, submit to the OpenAI API, view the response. Clean UI, built for the Frontend Engineer Technical Assessment.

---

- **Quick outline**

  - Assessment alignment | Features | Setup (Prerequisites, Install, API key, Run, Build) | Stack | Project structure

---

- **Assessment alignment**

  - **Prompt input + submit button** — Text area and Submit (Enter to send, Shift+Enter for new line)
  - **Fetch from AI API** — OpenAI Chat Completions API (e.g. `gpt-3.5-turbo`); can be swapped for HuggingFace if desired
  - **Display results dynamically** — Responses appear in the chat area as they’re received
  - **Error handling and loading states** — Loading indicator and “Sending…” on submit; API errors shown in a banner
  - **Bonus: Chat history** — Past prompts and responses saved and shown (persisted in `localStorage`)
  - **Bonus: Clear button** — “Clear history” to reset the conversation

---

- **Features**

  - **Prompt input** — Text area + Submit button (Enter to send, Shift+Enter for new line)
  - **OpenAI integration** — Chat Completions API (e.g. `gpt-3.5-turbo`)
  - **Dynamic results** — Responses in the chat area; scroll stays on latest message
  - **Loading state** — “Sending…” on the button and typing indicator while waiting
  - **Error handling** — API errors shown in a banner above the input
  - **Chat history** — Past prompts and responses saved and displayed (persisted in `localStorage`)
  - **Clear button** — “Clear history” to reset the conversation

---

- **Setup**

  - **Prerequisites** — Node.js 18+ and npm

  - **1. Install dependencies**

    ```bash
    npm install
    ```

  - **2. Configure API key**

    Copy the example env file and add your [OpenAI API key](https://platform.openai.com/api-keys).

    **Windows (PowerShell or Command Prompt):**
    ```bash
    copy .env.example .env
    ```

    **macOS / Linux:**
    ```bash
    cp .env.example .env
    ```

    Edit `.env` and set:
    ```
    VITE_OPENAI_API_KEY=sk-your-actual-key-here
    ```

    **Important:** Never commit `.env` or your real API key. `.env` is in `.gitignore`.

  - **3. Run the app**

    ```bash
    npm run dev
    ```

    Open the URL shown in the terminal (e.g. `http://localhost:5173` or `http://127.0.0.1:5173`).

  - **Build for production**

    ```bash
    npm run build
    ```

    Output is in `dist/`. Preview with:
    ```bash
    npm run preview
    ```

---

- **Stack**

  - **React 19** + **TypeScript**
  - **Vite** for dev server and build
  - **OpenAI Chat Completions API** for AI responses

---

- **Project structure**

  ```
  src/
    api/openai.ts   # OpenAI API client
    App.tsx         # Main app, state, history persistence
    App.css
    ChatHistory.tsx # Past messages + loading, auto-scroll to bottom
    ChatHistory.css
    PromptInput.tsx # Textarea + Submit, focus management
    PromptInput.css
    main.tsx        # Entry point, error boundary
    index.css       # Global styles
    types.ts        # ChatMessage type
    vite-env.d.ts  # Vite env types (e.g. VITE_OPENAI_API_KEY)
  ```
