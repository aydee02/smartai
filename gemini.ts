// This file handles the integration with Google's Gemini AI.
// Please replace the GEMINI_API_KEY value with your actual API key.

const GEMINI_API_KEY = 'AIzaSyCRsklkDtdwws3hqE2RwVITLQ4bEwCyuNE' ;

export interface BookGenerationParams {
  topic: string;
  keywords: string;
  genre: string;
  difficulty: string;
  age: string;
  length: string;
  language: 'ru' | 'kz';
}

export async function generateBookContent(params: BookGenerationParams): Promise<string> {
  if (GEMINI_API_KEY === 'AIzaSyCRsklkDtdwws3hqE2RwVITLQ4bEwCyuNE') {
    console.warn('Gemini API Key is missing. Returning mock data.');
    return mockBookGeneration(params);
  }

  const role = params.genre.toLowerCase().includes('научно') || params.genre.toLowerCase().includes('science') || params.genre.toLowerCase().includes('non-fiction')
      ? 'ученый' 
      : 'детский писатель';

  const prompt = `
    Ты — профессиональный ${role}.
    Напиши книгу на тему "${params.topic}" и ключевые слова "${params.keywords}".
    Уровень языка должен быть "${params.difficulty}", предназначенный для возраста "${params.age}".
    Объем текста: "${params.length}" слов.
    Язык: ${params.language === 'ru' ? 'Русский' : 'Казахский'}.
    
    Убедись, что текст адаптирован для детей Казахстана и использует соответствующий культурный контекст.
    Раздели текст на главы. Используй Markdown для форматирования (заголовки #, жирный текст **).
  `;

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: prompt }],
            },
          ],
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`Gemini API Error: ${response.statusText}`);
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (!text) {
      throw new Error('No content generated');
    }

    return text;
  } catch (error) {
    console.error('Error generating book:', error);
    throw error;
  }
}

export async function chatWithAI(context: string, question: string, language: 'ru' | 'kz'): Promise<string> {
  if (GEMINI_API_KEY === 'AIzaSyCRsklkDtdwws3hqE2RwVITLQ4bEwCyuNE') {
    return language === 'ru' 
      ? 'Это тестовый ответ от AI-Тьютора. Пожалуйста, добавьте API ключ для реальных ответов.' 
      : 'Бұл AI-Тьютордың сынақ жауабы. Нақты жауаптар үшін API кілтін қосыңыз.';
  }

  const prompt = `
    Контекст книги:
    ${context.substring(0, 10000)}... (truncated if too long)

    Вопрос пользователя: ${question}

    Ответь на вопрос как дружелюбный тьютор для ребенка. Язык ответа: ${language === 'ru' ? 'Русский' : 'Казахский'}.
  `;

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: prompt }],
            },
          ],
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`Gemini API Error: ${response.statusText}`);
    }

    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || 'Error generating response';
  } catch (error) {
    console.error('Error chatting with AI:', error);
    return language === 'ru' ? 'Произошла ошибка при связи с AI.' : 'AI-мен байланысу кезінде қате шықты.';
  }
}

function mockBookGeneration(params: BookGenerationParams): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const title = params.topic || (params.language === 'ru' ? 'Приключения' : 'Оқиғалар');
      const content = params.language === 'ru' 
        ? `# ${title}\n\n## Глава 1. Начало пути\n\nЖил-был герой в горах Алатау. ${params.keywords} окружали его. Это была удивительная история...\n\n## Глава 2. Встреча\n\nОн встретил новых друзей и узнал много нового.` 
        : `# ${title}\n\n## 1-тарау. Жол басы\n\nАлатау тауларында бір батыр өмір сүріпті. ${params.keywords} оны қоршап тұрды. Бұл таңғажайып оқиға болды...\n\n## 2-тарау. Кездесу\n\nОл жаңа достар тапты және көп нәрсені үйренді.`;
      resolve(content);
    }, 2000);
  });
}
