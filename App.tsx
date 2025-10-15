import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  SafeAreaViewBase,
  StyleSheet,
  Text,
  View,
} from "react-native";
import {
  useLLM,
  Message,
  LLAMA3_2_3B_SPINQUANT,
} from "react-native-executorch";

import { ChatMessage } from "./src/components/Chat/types";
import Chat from "./src/components/Chat";

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  center: {
    alignItems: "center",
    justifyContent: "center",
  },
});

function AppContent() {
  const [input, setInput] = useState<string>("");

  const llm = useLLM({ model: LLAMA3_2_3B_SPINQUANT });

  const messages: ChatMessage[] = llm.messageHistory.map(
    (msg: Message, index: number) => ({
      id: String(index),
      role: msg.role === "user" ? "user" : "assistant",
      content: msg.content,
      timestamp: "",
    })
  );

  useEffect(() => {
    if (!llm.isReady) {
      llm.configure({
        chatConfig: {
          systemPrompt:
            "Você é um assistente útil e prestativo. Responda em português.",
          contextWindowLength: 4096,
        },
      });
    }
  }, [llm]);

  async function handleSendMessage(message: string) {
    if (!message.trim() || !llm.isReady || llm.isGenerating) {
      return;
    }

    try {
      await llm.sendMessage(message.trim());
      setInput("");
    } catch (error) {
      console.error("Erro ao enviar mensagem:", error);
      Alert.alert("Erro", "Não foi possível enviar a mensagem.");
    }
  }

  if (!llm.isReady) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator />
        <Text>{`${Math.round((llm.downloadProgress ?? 0) * 100)}%`}</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container]}>
      <Chat
        isLoading={llm.isGenerating}
        messages={messages}
        onCopy={(message) => console.log("Copiado:", message.content)}
        inputValue={input}
        onInputChange={setInput}
        onSend={handleSendMessage}
      />
    </View>
  );
}

function App() {
  return <AppContent />;
}

export default App;
