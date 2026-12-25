document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const si = (slug, color) => `https://cdn.simpleicons.org/${slug}/${color}`;
  const siV9 = (slug) => `https://cdn.jsdelivr.net/npm/simple-icons@9/icons/${slug}.svg`;
  const di = (path) => `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${path}`;

  const skills = [
    { name: 'C++', icon: si('cplusplus', '00599C') },
    { name: 'C', icon: si('c', 'A8B9CC') },
    { name: 'Python', icon: si('python', '3776AB') },
    { name: 'SQL', icon: si('mysql', '4479A1') },
    { name: 'JavaScript', icon: si('javascript', 'F7DF1E') },
    { name: 'Java', icon: si('openjdk', 'ED8B00') },
    { name: 'C#', icon: di('csharp/csharp-original.svg') },
    { name: 'HTML5', icon: si('html5', 'E34F26') },
    { name: 'CSS3', icon: di('css3/css3-original.svg') },
    { name: 'PHP', icon: si('php', '777BB4') },
    { name: 'Bash', icon: si('gnubash', '4EAA25') },
    { name: 'TypeScript', icon: si('typescript', '3178C6') },
    { name: 'Go', icon: si('go', '00ADD8') },
    { name: 'DSA', mono: 'DSA' },
    { name: 'OOPS', mono: 'OO' },
    { name: 'Operating Systems', mono: 'OS' },
    { name: 'DBMS', mono: 'DB' },
    { name: 'Computer Networks', mono: 'CN' },
    { name: 'React.js', icon: si('react', '61DAFB') },
    { name: 'Next.js', icon: si('nextdotjs', 'FFFFFF') },
    { name: 'Redux', icon: si('redux', '764ABC') },
    { name: 'Bootstrap', icon: si('bootstrap', '7952B3') },
    { name: 'Material UI', icon: si('mui', '007FFF') },
    { name: 'Axios', icon: si('axios', '5A29E4') },
    { name: 'D3.js', icon: si('d3', 'F9A03C') },
    { name: 'Responsive UI/UX', mono: 'UX' },
    { name: 'React i18n', icon: si('i18next', '26A69A') },
    { name: 'DOM Manipulation', mono: 'DOM' },
    { name: 'JSON', icon: si('json', 'FFFFFF') },
    { name: 'Node.js', icon: si('nodedotjs', '339933') },
    { name: 'Express.js', icon: si('express', 'FFFFFF') },
    { name: 'Flask', icon: si('flask', 'FFFFFF') },
    { name: 'FastAPI', icon: si('fastapi', '009688') },
    { name: 'REST APIs', mono: 'API' },
    { name: 'Kafka', icon: si('apachekafka', 'FFFFFF') },
    { name: 'Microservices', mono: 'μS' },
    { name: 'RabbitMQ', icon: si('rabbitmq', 'FF6600') },
    { name: 'Redis', icon: si('redis', 'DC382D') },
    { name: 'ETL Pipelines', mono: 'ETL' },
    { name: 'SQLAlchemy', icon: si('sqlalchemy', 'D71F00') },
    { name: 'Sequelize', icon: si('sequelize', '52B0E7') },
    { name: 'JWT', icon: si('jsonwebtokens', 'FFFFFF') },
    { name: 'GraphQL', icon: si('graphql', 'E10098') },
    { name: 'WebSockets', icon: si('socketdotio', 'FFFFFF') },
    { name: 'gRPC', icon: di('grpc/grpc-original.svg') },
    { name: 'Batch Processing', mono: 'BP' },
    { name: 'Data Processing', mono: 'DP' },
    { name: 'Data Pipelines', mono: 'PIPE' },
    { name: 'Data Modeling', mono: 'DM' },
    { name: 'MongoDB', icon: si('mongodb', '47A248') },
    { name: 'Mongoose', icon: si('mongoose', '880000') },
    { name: 'PostgreSQL', icon: si('postgresql', '4169E1') },
    { name: 'MySQL', icon: si('mysql', '4479A1') },
    { name: 'DuckDB', icon: si('duckdb', 'FFF000') },
    { name: 'Vector Databases', mono: 'VDB' },
    { name: 'Cassandra', icon: si('apachecassandra', '1287B1') },
    { name: 'ChromaDB', mono: 'CH' },
    { name: 'Pinecone', mono: 'PC' },
    { name: 'FAISS', mono: 'FA' },
    { name: 'Docker', icon: si('docker', '2496ED') },
    { name: 'Git', icon: si('git', 'F05032') },
    { name: 'GitHub Actions', icon: si('githubactions', '2088FF') },
    { name: 'Terraform', icon: si('terraform', '7B42BC') },
    { name: 'CI/CD Pipelines', mono: 'CI' },
    { name: 'Jenkins', icon: si('jenkins', 'D24939') },
    { name: 'Grafana', icon: si('grafana', 'F46800') },
    { name: 'Azure', icon: di('azure/azure-original.svg') },
    { name: 'AWS', icon: 'https://skillicons.dev/icons?i=aws' },
    { name: 'GCP', icon: si('googlecloud', '4285F4') },
    { name: 'Jest', icon: si('jest', 'C21325') },
    { name: 'React Testing Library', icon: si('testinglibrary', 'E33332') },
    { name: 'Cypress', icon: si('cypress', '69D3A7') },
    { name: 'Postman', icon: si('postman', 'FF6C37') },
    { name: 'Swagger', icon: si('swagger', '85EA2D') },
    { name: 'Jira', icon: si('jira', '0052CC') },
    { name: 'Atlassian', icon: si('atlassian', '0052CC') },
    { name: 'n8n', icon: si('n8n', 'EA4B71') },
    { name: 'Workflow Automation', mono: 'WA' },
    { name: 'API Integrations', mono: 'INT' },
    { name: 'AI Orchestration', mono: 'ORCH' },
    { name: 'GCC / G++', icon: di('gcc/gcc-original.svg') },
    { name: 'VS Code', icon: di('vscode/vscode-original.svg') },
    { name: 'Linux', icon: si('linux', 'FCC624') },
    { name: 'npm', icon: si('npm', 'CB3837') },
    { name: 'Tableau', icon: siV9('tableau'), light: true },
    { name: 'Power BI', icon: siV9('powerbi'), light: true },
    { name: 'Claude', icon: si('anthropic', 'D4A27F') },
    { name: 'Cursor AI', icon: si('cursor', 'FFFFFF') },
    { name: 'Codex', icon: siV9('openai'), light: true },
    { name: 'Antigravity', mono: 'AG' },
    { name: 'OpenAI API', icon: siV9('openai'), light: true },
    { name: 'Google Gemini API', icon: si('googlegemini', '8E75B2') },
    { name: 'Llama', icon: si('meta', '0082FB') },
    { name: 'LangChain', icon: si('langchain', 'FFFFFF') },
    { name: 'LangGraph', icon: si('langgraph', 'FFFFFF') },
    { name: 'RAG', mono: 'RAG' },
    { name: 'Prompt Engineering', mono: 'PE' },
    { name: 'AI Agents', mono: 'AA' },
    { name: 'Multi-Agent Systems', mono: 'MAS' },
    { name: 'Agentic AI', mono: 'AI' },
    { name: 'MCP', mono: 'MCP' },
    { name: 'Vector Embeddings', mono: 'VE' },
    { name: 'Hugging Face', icon: si('huggingface', 'FFD21E') },
    { name: 'Scikit-learn', icon: si('scikitlearn', 'F7931E') },
    { name: 'TensorFlow', icon: si('tensorflow', 'FF6F00') },
    { name: 'Keras', icon: si('keras', 'D00000') },
    { name: 'PyTorch', icon: si('pytorch', 'EE4C2C') },
    { name: 'NumPy', icon: si('numpy', '4DABCF') },
    { name: 'Pandas', icon: si('pandas', 'E70488') },
    { name: 'OpenCV', icon: si('opencv', '5C3EE8') },
    { name: 'NLP', mono: 'NLP' },
    { name: 'Computer Vision', mono: 'CV' },
    { name: 'OpenAI Whisper', icon: siV9('openai'), light: true },
    { name: 'Deepgram', icon: si('deepgram', '13EF93') },
    { name: 'ElevenLabs', icon: si('elevenlabs', 'FFFFFF') },
    { name: 'Azure AI Speech', icon: di('azure/azure-original.svg') },
    { name: 'LiveKit', icon: si('livekit', 'FFFFFF') },
    { name: 'Real-time Speech', mono: 'RTS' },
    { name: 'STT', mono: 'STT' },
    { name: 'TTS', mono: 'TTS' },
    { name: 'Vue.js', icon: si('vuedotjs', '4FC08D') },
    { name: 'Angular', icon: si('angular', 'DD0031') },
    { name: 'Django', icon: si('django', '44B78B') },
    { name: 'ASP.NET Core', icon: di('dotnetcore/dotnetcore-original.svg') },
    { name: 'LLMs', mono: 'LLM' },
    { name: 'Hugging Face Transformers', mono: 'HFT' },
    { name: 'AI Chatbots', mono: 'BOT' },
    { name: 'Confluence', icon: si('confluence', '2684FF') },
    { name: 'Amazon Bedrock', mono: 'BR' },
    { name: 'Azure Functions', mono: 'AZF' },
    { name: 'Microsoft Entra ID', mono: 'ENTRA' },
    { name: 'Silero VAD', mono: 'VAD' },
    { name: 'Streamlit', icon: si('streamlit', 'FF4B4B') },
    { name: 'NetworkX', mono: 'NX' },
    { name: 'Plotly', icon: si('plotly', '636EFA') },
    { name: 'Binance API', icon: si('binance', 'F0B90B') },
    { name: 'DuckDuckGo Search', icon: si('duckduckgo', 'DE5833') },
    { name: 'PyPDF', mono: 'PDF' },
    { name: 'Regex', mono: 'REGEX' },
  ];

  const track = document.getElementById('skills-track');
  if (!track) return;

  const createSkillEl = (skill) => {
    const el = document.createElement('div');
    el.className = 'skill-logo';

    if (skill.icon) {
      const img = document.createElement('img');
      img.src = skill.icon;
      img.alt = skill.name;
      img.loading = 'lazy';
      if (skill.light) img.className = 'skill-icon-light';
      el.appendChild(img);

      const tip = document.createElement('span');
      tip.className = 'skill-tooltip';
      tip.textContent = skill.name;
      el.appendChild(tip);
    } else {
      el.classList.add('skill-logo--text');
      const name = document.createElement('span');
      name.className = 'skill-name';
      name.textContent = skill.name;
      el.appendChild(name);
    }

    return el;
  };

  skills.forEach((skill) => track.appendChild(createSkillEl(skill)));

  Array.from(track.children).forEach((item) => {
    const clone = item.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    track.appendChild(clone);
  });
});
