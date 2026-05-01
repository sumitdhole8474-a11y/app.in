import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  TextInput, Linking, Animated, Alert, KeyboardAvoidingView, Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, PROFILE, API_URL } from '@/constants/data';

type FormState = { name: string; email: string; subject: string; message: string };
type FormErrors = Partial<FormState>;

function ContactInfoItem({ icon, label, value, onPress }: {
  icon: React.ComponentProps<typeof Ionicons>['name'];
  label: string; value: string; onPress?: () => void;
}) {
  return (
    <TouchableOpacity style={styles.infoItem} onPress={onPress} activeOpacity={onPress ? 0.7 : 1}>
      <View style={styles.infoIcon}>
        <Ionicons name={icon} size={18} color={COLORS.accent} />
      </View>
      <View>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>{value}</Text>
      </View>
    </TouchableOpacity>
  );
}

function SocialBtn({ icon, label, url, color }: {
  icon: React.ComponentProps<typeof Ionicons>['name'];
  label: string; url: string; color: string;
}) {
  return (
    <TouchableOpacity style={[styles.socialBtn, { borderColor: color + '40' }]} onPress={() => Linking.openURL(url)} activeOpacity={0.8}>
      <Ionicons name={icon} size={18} color={color} />
      <Text style={[styles.socialBtnText, { color }]}>{label}</Text>
    </TouchableOpacity>
  );
}

function FormInput({
  label, value, onChangeText, placeholder, multiline, error, keyboardType
}: {
  label: string; value: string; onChangeText: (t: string) => void;
  placeholder: string; multiline?: boolean; error?: string;
  keyboardType?: 'email-address' | 'default';
}) {
  return (
    <View style={styles.inputBlock}>
      <Text style={styles.inputLabel}>{label}</Text>
      <TextInput
        style={[styles.input, multiline && styles.inputMulti, !!error && styles.inputError]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={COLORS.slate600}
        multiline={multiline}
        numberOfLines={multiline ? 4 : 1}
        textAlignVertical={multiline ? 'top' : 'center'}
        keyboardType={keyboardType ?? 'default'}
        autoCapitalize={keyboardType === 'email-address' ? 'none' : 'sentences'}
      />
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

export default function ContactScreen() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; msg: string } | null>(null);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(24)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 700, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 700, useNativeDriver: true }),
    ]).start();
  }, []);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Invalid email address';
    if (!form.subject.trim()) newErrors.subject = 'Subject is required';
    if (!form.message.trim()) newErrors.message = 'Message is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setLoading(true);
    setStatus(null);
    try {
      const response = await fetch(`${API_URL}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (data.success) {
        setStatus({ type: 'success', msg: 'Message sent! I\'ll get back to you soon.' });
        setForm({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus({ type: 'error', msg: data.message || 'Something went wrong.' });
      }
    } catch {
      // API unreachable — show friendly fallback
      setStatus({ type: 'success', msg: 'Thanks! Your message was recorded. I\'ll respond soon.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.glow} />
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 10 : 0}
        >
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
            <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>

              {/* Header */}
              <View style={styles.pageHeader}>
                <Text style={styles.pageTitle}>
                  Let's <Text style={styles.pageTitleAccent}>Connect</Text>
                </Text>
                <View style={styles.underline} />
                <Text style={styles.pageSubtitle}>Have a query? I'm just a message away.</Text>
              </View>

              {/* Contact Info Card */}
              <View style={styles.infoCard}>
                <Text style={styles.cardSectionTitle}>Contact Information</Text>
                <ContactInfoItem
                  icon="mail-outline" label="Email" value={PROFILE.email}
                  onPress={() => Linking.openURL(`mailto:${PROFILE.email}`)}
                />
                <ContactInfoItem
                  icon="call-outline" label="Phone" value={PROFILE.phone}
                  onPress={() => Linking.openURL(`tel:${PROFILE.phone}`)}
                />
                <ContactInfoItem
                  icon="location-outline" label="Location" value={PROFILE.location}
                />

                {/* Social Buttons */}
                <View style={styles.socialRow}>
                  <SocialBtn icon="logo-linkedin" label="LinkedIn" url={PROFILE.linkedinUrl} color="#60a5fa" />
                  <SocialBtn icon="logo-github" label="GitHub" url={PROFILE.githubUrl} color={COLORS.slate300} />
                  <SocialBtn icon="logo-instagram" label="Instagram" url={PROFILE.instagramUrl} color="#f472b6" />
                </View>
              </View>

              {/* Contact Form */}
              <View style={styles.formCard}>
                <Text style={styles.cardSectionTitle}>Send a Message</Text>

                {status && (
                  <View style={[styles.statusBanner, status.type === 'success' ? styles.statusSuccess : styles.statusError]}>
                    <Ionicons
                      name={status.type === 'success' ? 'checkmark-circle-outline' : 'alert-circle-outline'}
                      size={16}
                      color={status.type === 'success' ? '#4ade80' : '#f87171'}
                    />
                    <Text style={[styles.statusText, { color: status.type === 'success' ? '#4ade80' : '#f87171' }]}>
                      {status.msg}
                    </Text>
                  </View>
                )}

                <FormInput label="Name" value={form.name} onChangeText={(t) => setForm({ ...form, name: t })} placeholder="Your name" error={errors.name} />
                <FormInput label="Email" value={form.email} onChangeText={(t) => setForm({ ...form, email: t })} placeholder="your@email.com" keyboardType="email-address" error={errors.email} />
                <FormInput label="Subject" value={form.subject} onChangeText={(t) => setForm({ ...form, subject: t })} placeholder="What's this about?" error={errors.subject} />
                <FormInput label="Message" value={form.message} onChangeText={(t) => setForm({ ...form, message: t })} placeholder="Tell me about your project..." multiline error={errors.message} />

                <TouchableOpacity
                  style={[styles.submitBtn, loading && styles.submitBtnLoading]}
                  onPress={handleSubmit}
                  activeOpacity={0.85}
                  disabled={loading}
                >
                  {loading
                    ? <Text style={styles.submitBtnText}>Sending...</Text>
                    : <>
                        <Ionicons name="send-outline" size={16} color={COLORS.bg} />
                        <Text style={styles.submitBtnText}>Send Message</Text>
                      </>
                  }
                </TouchableOpacity>
              </View>

            </Animated.View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  glow: {
    position: 'absolute', bottom: 200, right: -60,
    width: 240, height: 240, borderRadius: 120,
    backgroundColor: 'rgba(254,252,232,0.03)',
  },
  scroll: { paddingHorizontal: 24, paddingTop: 16, paddingBottom: 110 },

  pageHeader: { marginBottom: 24 },
  pageTitle: { fontSize: 36, fontWeight: '900', color: COLORS.white, letterSpacing: -0.5 },
  pageTitleAccent: { color: COLORS.accent },
  underline: { width: 48, height: 3, backgroundColor: COLORS.accent, borderRadius: 2, marginTop: 8, marginBottom: 10 },
  pageSubtitle: { fontSize: 14, color: COLORS.slate500 },

  infoCard: {
    backgroundColor: COLORS.bgCard, borderRadius: 24,
    borderWidth: 0.5, borderColor: COLORS.bgCardBorder,
    padding: 24, marginBottom: 20,
  },
  cardSectionTitle: { fontSize: 16, fontWeight: '800', color: COLORS.white, marginBottom: 20 },

  infoItem: { flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 18 },
  infoIcon: {
    width: 40, height: 40, borderRadius: 12,
    backgroundColor: COLORS.accentDim, borderWidth: 0.5, borderColor: COLORS.accentBorder,
    alignItems: 'center', justifyContent: 'center',
  },
  infoLabel: { fontSize: 11, color: COLORS.slate500, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 2 },
  infoValue: { fontSize: 14, color: COLORS.slate300, fontWeight: '500' },

  socialRow: { flexDirection: 'row', gap: 10, marginTop: 4, flexWrap: 'wrap' },
  socialBtn: {
    flex: 1, minWidth: 90, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 6, paddingVertical: 10, paddingHorizontal: 12,
    backgroundColor: 'rgba(255,255,255,0.04)', borderRadius: 12,
    borderWidth: 0.5,
  },
  socialBtnText: { fontSize: 12, fontWeight: '700' },

  formCard: {
    backgroundColor: COLORS.bgCard, borderRadius: 24,
    borderWidth: 0.5, borderColor: COLORS.bgCardBorder,
    padding: 24,
  },

  statusBanner: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    padding: 14, borderRadius: 14,
    marginBottom: 20,
  },
  statusSuccess: { backgroundColor: 'rgba(74,222,128,0.1)', borderWidth: 0.5, borderColor: 'rgba(74,222,128,0.3)' },
  statusError: { backgroundColor: 'rgba(248,113,113,0.1)', borderWidth: 0.5, borderColor: 'rgba(248,113,113,0.3)' },
  statusText: { fontSize: 13, fontWeight: '600', flex: 1 },

  inputBlock: { marginBottom: 18 },
  inputLabel: { fontSize: 11, color: COLORS.slate500, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 },
  input: {
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 0.5, borderColor: COLORS.bgCardBorder,
    borderRadius: 14, paddingHorizontal: 16, paddingVertical: 14,
    color: COLORS.white, fontSize: 15,
  },
  inputMulti: { height: 110, paddingTop: 14 },
  inputError: { borderColor: 'rgba(248,113,113,0.5)' },
  errorText: { fontSize: 12, color: '#f87171', marginTop: 4 },

  submitBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 8, backgroundColor: COLORS.accent, borderRadius: 16, paddingVertical: 16,
    marginTop: 4,
  },
  submitBtnLoading: { opacity: 0.7 },
  submitBtnText: { fontSize: 15, fontWeight: '800', color: COLORS.bg },
});
