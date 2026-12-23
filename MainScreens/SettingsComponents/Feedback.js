import {
    View,
    Text,
    StyleSheet,
    TextInput,
    Pressable,
    Linking,
    Alert,
    KeyboardAvoidingView,
    Platform,
} from 'react-native'
import { useState } from 'react'
import generalStyles from '../../CustomModules/generalStyles'

const MAX_LENGTH = 500

export default function Feedback() {
    const [feedback, setFeedback] = useState('')
    const [error, setError] = useState(false)
    const [isFocused, setIsFocused] = useState(false)

    const sendToWhatsapp = async () => {
        const trimmed = feedback.trim()
        if (!trimmed) {
            setError(true)
            return
        }

        setError(false)
        const phoneNumber = '265987280974'
        const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(trimmed)}`

        try {
            await Linking.openURL(url)
        } catch (e) {
            console.log('WhatsApp open error:', e)
            Alert.alert('Error', 'Could not open WhatsApp. Please make sure it is installed.')
        }
    }

    return (
        <KeyboardAvoidingView
            style={[generalStyles.main, styles.screen]}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <View style={styles.container}>
                <Text style={styles.title}>Share your feedback</Text>
                <Text style={styles.subtitle}>
                    Be honest with us. What did you like, and what should we fix?
                </Text>

                <View style={styles.card}>
                    <TextInput
                        value={feedback}
                        onChangeText={(text) => {
                            setFeedback(text)
                            if (error && text.trim()) setError(false)
                        }}
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => setIsFocused(false)}
                        placeholder="Type your feedback here..."
                        placeholderTextColor="#9CA3AF"
                        multiline
                        maxLength={MAX_LENGTH}
                        style={[
                            styles.input,
                            isFocused && styles.inputFocused,
                            error && styles.inputError,
                        ]}
                    />

                    <View style={styles.metaRow}>
                        {error ? (
                            <Text style={styles.error}>Please enter some feedback first.</Text>
                        ) : (
                            <View />
                        )}
                        <Text style={styles.counter}>
                            {feedback.length}/{MAX_LENGTH}
                        </Text>
                    </View>

                    <Pressable
                        onPress={sendToWhatsapp}
                        style={({ pressed }) => [
                            styles.button,
                            pressed && styles.buttonPressed,
                        ]}
                    >
                        <Text style={styles.buttonText}>Send via WhatsApp</Text>
                    </Pressable>
                </View>
            </View>
        </KeyboardAvoidingView>
    )
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 20,
    },
    container: {
        width: '100%',
        maxWidth: 400,
    },
    title: {
        fontSize: 24,
        fontWeight: '700',
        color: '#111827',
        marginBottom: 6,
    },
    subtitle: {
        fontSize: 15,
        lineHeight: 22,
        color: '#6B7280',
        marginBottom: 20,
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 20,
        // Android shadow
        elevation: 4,
        // iOS shadow
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
    },
    input: {
        minHeight: 130,
        width: '100%',
        textAlignVertical: 'top',
        padding: 14,
        fontSize: 15,
        color: '#111827',
        backgroundColor: '#F9FAFB',
        borderWidth: 1.5,
        borderColor: '#E5E7EB',
        borderRadius: 12,
    },
    inputFocused: {
        borderColor: '#25D366',
        backgroundColor: '#FFFFFF',
    },
    inputError: {
        borderColor: '#EF4444',
        backgroundColor: '#FEF2F2',
    },
    metaRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 8,
        marginBottom: 18,
    },
    error: {
        color: '#EF4444',
        fontSize: 13,
        fontWeight: '500',
    },
    counter: {
        fontSize: 12,
        color: '#9CA3AF',
    },
    button: {
        width: '100%',
        height: 50,
        borderRadius: 12,
        backgroundColor: '#25D366',
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonPressed: {
        opacity: 0.85,
        transform: [{ scale: 0.98 }],
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
    },
})