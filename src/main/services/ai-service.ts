import OpenAI from 'openai';
import type { ChatCompletionMessageParam } from 'openai/resources/chat/completions';
import type { Message } from '../../shared/types';

export class AIService {
  private client: OpenAI | null = null;

  setApiKey(apiKey: string) {
    if (apiKey) {
      this.client = new OpenAI({
        apiKey,
        dangerouslyAllowBrowser: false,
      });
    } else {
      this.client = null;
    }
  }

  async chat(messages: Pick<Message, 'role' | 'content'>[]): Promise<string> {
    if (!this.client) {
      return '请先在设置中配置 OpenAI API Key';
    }

    try {
      const completion = await this.client.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: this.toOpenAIMessages(messages),
      });

      return completion.choices[0]?.message?.content || '抱歉，我没有理解您的意思';
    } catch (error) {
      console.error('AI请求失败:', error);
      return '抱歉，AI服务暂时不可用，请检查网络连接或API Key';
    }
  }

  async *chatStream(messages: Pick<Message, 'role' | 'content'>[]) {
    if (!this.client) {
      yield '请先在设置中配置 OpenAI API Key';
      return;
    }

    try {
      const stream = await this.client.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: this.toOpenAIMessages(messages),
        stream: true,
      });

      for await (const chunk of stream) {
        const content = chunk.choices[0]?.delta?.content;
        if (content) {
          yield content;
        }
      }
    } catch (error) {
      console.error('AI流式请求失败:', error);
      yield '抱歉，AI服务暂时不可用';
    }
  }

  private toOpenAIMessages(messages: Pick<Message, 'role' | 'content'>[]): ChatCompletionMessageParam[] {
    return messages.map(({ role, content }) => ({ role, content }));
  }
}
