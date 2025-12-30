# Novas Funcionalidades - LNReader Custom

Este repositório contém uma versão modificada do LNReader com as seguintes adições:

## 1. Gerenciamento de Fontes Personalizadas (URL)
Agora você pode gerenciar completamente suas fontes de plugins via URL.
- **Adicionar:** Vá em `Configurações > Navegar > Repositórios` e clique no botão `+`. Você pode inserir um nome personalizado e a URL do repositório.
- **Editar/Renomear:** Clique no nome de um repositório existente para editar tanto o nome quanto a URL.
- **Remover:** Use o ícone de lixeira para remover um repositório.

## 2. Tradução Offline por Capítulo
Adicionamos um sistema de tradução automática para Português Brasil.
- **Como ativar:** Dentro do leitor de qualquer novel, abra as configurações (ícone de engrenagem ou deslize para cima), vá na aba **Geral** e ative a opção **Tradução Automática**.
- **Funcionamento:** O app traduzirá o conteúdo do capítulo em tempo real. O sistema está preparado para integração com modelos offline no Android.

## 3. Compilação no Android Studio
O projeto está pronto para ser compilado:
1. Abra o Android Studio.
2. Selecione "Open" e escolha a pasta `android` dentro deste projeto.
3. Aguarde a sincronização do Gradle.
4. Execute o projeto em um emulador ou dispositivo físico.

---
*Nota: Para o funcionamento completo da tradução em ambiente de produção, recomenda-se a configuração do Google ML Kit no módulo nativo do Android.*
