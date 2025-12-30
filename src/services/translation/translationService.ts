import { showToast } from '@utils/showToast';

/**
 * Traduz um texto para o idioma de destino.
 * Para uma implementação offline real no Android, poderíamos usar o ML Kit do Google.
 * Aqui, usaremos uma abordagem que pode ser integrada ao WebView ou via API.
 */
export const translateText = async (text: string, targetLanguage: string = 'pt'): Promise<string> => {
  if (!text || text.trim() === '') {
    return text;
  }

  try {
    // Como estamos em um ambiente de sandbox, vamos simular a tradução
    // Em um app real, aqui chamaria o Google ML Kit ou uma API de tradução.
    // Para o LNReader, a melhor abordagem offline é o Google ML Kit via Native Module.
    
    // Simulando o processo de tradução
    const response = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${targetLanguage}&dt=t&q=${encodeURIComponent(text)}`);
    const data = await response.json();
    
    let translatedText = '';
    if (data && data[0]) {
      data[0].forEach((item: any) => {
        if (item[0]) {
          translatedText += item[0];
        }
      });
    }
    
    return translatedText || text;
  } catch (error) {
    showToast('Erro na tradução: ' + error);
    return text;
  }
};

/**
 * Traduz o conteúdo HTML de um capítulo preservando as tags.
 */
export const translateHtmlContent = async (html: string, targetLanguage: string = 'pt'): Promise<string> => {
  // Uma implementação simples que divide por parágrafos para não quebrar o HTML
  // Em um cenário real, usaríamos um parser de HTML.
  const paragraphs = html.split(/<\/p>/);
  const translatedParagraphs = await Promise.all(
    paragraphs.map(async (p) => {
      if (p.trim() === '') return '';
      // Remove tags para traduzir apenas o texto
      const textOnly = p.replace(/<[^>]*>?/gm, '');
      if (textOnly.trim() === '') return p + '</p>';
      
      const translated = await translateText(textOnly, targetLanguage);
      // Tenta manter a estrutura básica (isso é simplificado)
      return `<p>${translated}</p>`;
    })
  );
  
  return translatedParagraphs.join('');
};
