import React from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  ToastAndroid,
  TouchableOpacity,
  View,
} from 'react-native';

import { styles } from './styles';
import { ChatMessage, ChatProps } from './types';

const Chat: React.FC<ChatProps> = ({
  isLoading,
  messages,
  copyButtonLabel = 'Copiar texto',
  copySuccessTitle = 'Copiado',
  copySuccessMessage = 'Conteúdo copiado para a área de transferência.',
  assistantInitials = 'AI',
  emptyState,
  inputValue,
  onCopy,
  onInputChange,
  onSend,
}) => {
  const notifySuccess = React.useCallback(() => {
    if (Platform.OS === 'android') {
      ToastAndroid.show(copySuccessMessage, ToastAndroid.SHORT);
    } else {
      Alert.alert(copySuccessTitle, copySuccessMessage);
    }
  }, [copySuccessMessage, copySuccessTitle]);

  const handleCopy = React.useCallback(
    (message: ChatMessage) => {
      onCopy?.(message);
      notifySuccess();

      if (!onCopy) {
        Alert.alert(
          'Área de transferência indisponível',
          'Não foi possível copiar o conteúdo automaticamente. Forneça um manipulador "onCopy" para tratar essa ação manualmente.',
        );
      }
    },
    [notifySuccess, onCopy],
  );

  const handleSubmit = () => {
    if (inputValue && inputValue.trim().length > 0) {
      onSend?.(inputValue.trim());
    }
  };

  if (!messages.length && emptyState) {
    return <View style={styles.emptyStateContainer}>{emptyState}</View>;
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
    >
      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          {messages.map(message => {
            const isUser = message.role === 'user';

            return (
              <View
                key={message.id}
                style={[
                  styles.messageRow,
                  isUser ? styles.messageRowUser : styles.messageRowAssistant,
                ]}
              >
                {!isUser && (
                  <View style={styles.avatar}>
                    <Text style={styles.avatarText}>{assistantInitials}</Text>
                  </View>
                )}

                <View
                  style={[
                    styles.bubble,
                    isUser ? styles.bubbleUser : styles.bubbleAssistant,
                  ]}
                >
                  <Text
                    style={[
                      styles.messageText,
                      isUser
                        ? styles.messageTextUser
                        : styles.messageTextAssistant,
                    ]}
                  >
                    {message.content}
                  </Text>

                  {!isUser && (
                    <TouchableOpacity
                      onPress={() => handleCopy(message)}
                      style={styles.copyButton}
                      accessibilityRole="button"
                      accessibilityLabel="Copiar mensagem da assistente"
                    >
                      <Text style={styles.copyButtonText}>
                        {copyButtonLabel}
                      </Text>
                    </TouchableOpacity>
                  )}

                  {message.timestamp && (
                    <Text style={styles.timestamp}>{message.timestamp}</Text>
                  )}
                </View>
              </View>
            );
          })}

          {isLoading ? (
            <View style={styles.messageRow}>
              <ActivityIndicator />
            </View>
          ) : null}
        </ScrollView>

        <View style={styles.contentInput}>
          <TextInput
            style={styles.input}
            placeholder="Digite uma mensagem..."
            placeholderTextColor="#999"
            value={inputValue}
            onChangeText={onInputChange}
            onSubmitEditing={handleSubmit}
            returnKeyType="send"
            multiline
          />

          <TouchableOpacity style={styles.buttonSend} onPress={handleSubmit}>
            <Text style={styles.buttonSendText}>{'>'}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

export default React.memo(Chat);
