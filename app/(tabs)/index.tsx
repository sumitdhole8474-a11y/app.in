import React, { useEffect, useRef } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Linking, Animated, Dimensions, Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { COLORS, PROFILE, TECH_STACK } from '@/constants/data';

const { width } = Dimensions.get('window');

function AvailabilityBadge() {
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1.4, duration: 900, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 1, duration: 900, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  return (
    <View style={styles.badge}>
      <View style={styles.badgeDot}>
        <Animated.View style={[styles.badgePulse, { transform: [{ scale: pulse }] }]} />
        <View style={styles.badgeCore} />
      </View>
      <Text style={styles.badgeText}>{PROFILE.availabilityText}</Text>
    </View>
  );
}

function TechChip({ name }: { name: string }) {
  return (
    <View style={styles.techChip}>
      <Text style={styles.techChipText}>{name}</Text>
    </View>
  );
}

function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <View style={styles.statCard}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

export default function HomeScreen() {
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 800, useNativeDriver: true }),
    ]).start();
  }, []);

  const openLink = (url: string) => Linking.openURL(url);

  return (
    <View style={styles.container}>
      {/* Background glow */}
      <View style={styles.glowTop} />
      <View style={styles.glowBottom} />

      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>

            {/* Header */}
            <View style={styles.header}>
              <Text style={styles.headerGreeting}>Hello, World! 👋</Text>
              <TouchableOpacity
                style={styles.headerGithub}
                onPress={() => openLink(PROFILE.githubUrl)}
              >
                <Ionicons name="logo-github" size={22} color={COLORS.slate300} />
              </TouchableOpacity>
            </View>

            {/* Availability */}
            {PROFILE.isAvailableForHire && <AvailabilityBadge />}

            {/* Hero Text */}
            <View style={styles.heroTextBlock}>
              <Text style={styles.heroIntro}>I'm</Text>
              <Text style={styles.heroName}>
                {PROFILE.firstName}{'\n'}
                <Text style={styles.heroNameAccent}>{PROFILE.lastName}</Text>
              </Text>
              <Text style={styles.heroTagline}>{PROFILE.tagline}</Text>
            </View>

            {/* Bio */}
            <Text style={styles.heroBio}>{PROFILE.bio}</Text>

            {/* Stats Row */}
            <View style={styles.statsRow}>
              <StatCard value="2+" label="Years Coding" />
              <StatCard value="8.8" label="CGPA" />
              <StatCard value="5+" label="Projects" />
            </View>

            {/* Avatar Card */}
            <View style={styles.avatarCard}>
              <LinearGradient
                colors={['rgba(254,252,232,0.15)', 'rgba(254,252,232,0.03)']}
                style={styles.avatarGradient}
              >
                <View style={styles.avatarCircle}>
                  <Text style={styles.avatarInitials}>SD</Text>
                </View>
                <View style={styles.avatarInfo}>
                  <Text style={styles.avatarName}>{PROFILE.name}</Text>
                  <Text style={styles.avatarRole}>Full Stack Expert · Amravati, IN</Text>
                  <View style={styles.avatarStatus}>
                    <View style={styles.avatarStatusDot} />
                    <Text style={styles.avatarStatusText}>Open to opportunities</Text>
                  </View>
                </View>
              </LinearGradient>
            </View>

            {/* Tech Stack */}
            <View style={styles.sectionBlock}>
              <Text style={styles.sectionLabel}>Tech Stack</Text>
              <View style={styles.techRow}>
                {TECH_STACK.map((t) => <TechChip key={t} name={t} />)}
              </View>
            </View>

            {/* CTA Buttons */}
            <View style={styles.ctaRow}>
              <TouchableOpacity
                style={styles.ctaPrimary}
                onPress={() => router.push('/(tabs)/projects')}
                activeOpacity={0.85}
              >
                <Text style={styles.ctaPrimaryText}>View My Work</Text>
                <Ionicons name="arrow-forward" size={16} color={COLORS.bg} />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.ctaSecondary}
                onPress={() => router.push('/(tabs)/contact')}
                activeOpacity={0.85}
              >
                <Text style={styles.ctaSecondaryText}>Hire Me</Text>
              </TouchableOpacity>
            </View>

            {/* Social Links */}
            <View style={styles.socialRow}>
              <TouchableOpacity
                style={styles.socialBtn}
                onPress={() => openLink(PROFILE.githubUrl)}
              >
                <Ionicons name="logo-github" size={20} color={COLORS.slate300} />
                <Text style={styles.socialBtnText}>GitHub</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.socialBtn}
                onPress={() => openLink(PROFILE.linkedinUrl)}
              >
                <Ionicons name="logo-linkedin" size={20} color={COLORS.slate300} />
                <Text style={styles.socialBtnText}>LinkedIn</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.socialBtn}
                onPress={() => openLink(PROFILE.instagramUrl)}
              >
                <Ionicons name="logo-instagram" size={20} color={COLORS.slate300} />
                <Text style={styles.socialBtnText}>Instagram</Text>
              </TouchableOpacity>
            </View>

          </Animated.View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  glowTop: {
    position: 'absolute', top: -60, left: width * 0.3,
    width: 300, height: 300,
    borderRadius: 150,
    backgroundColor: 'rgba(254,252,232,0.04)',
  },
  glowBottom: {
    position: 'absolute', bottom: 100, right: -80,
    width: 250, height: 250,
    borderRadius: 125,
    backgroundColor: 'rgba(254,252,232,0.03)',
  },
  scrollContent: { paddingHorizontal: 24, paddingTop: 8, paddingBottom: 110 },

  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  headerGreeting: { fontSize: 15, color: COLORS.slate400, fontWeight: '500' },
  headerGithub: {
    width: 40, height: 40, borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 0.5, borderColor: COLORS.bgCardBorder,
    alignItems: 'center', justifyContent: 'center',
  },

  badge: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    alignSelf: 'flex-start',
    paddingHorizontal: 14, paddingVertical: 7,
    borderRadius: 100,
    borderWidth: 1, borderColor: 'rgba(254,252,232,0.2)',
    backgroundColor: 'rgba(254,252,232,0.05)',
    marginBottom: 20,
  },
  badgeDot: { width: 10, height: 10, alignItems: 'center', justifyContent: 'center' },
  badgePulse: {
    position: 'absolute', width: 10, height: 10,
    borderRadius: 5, backgroundColor: 'rgba(250,204,21,0.4)',
  },
  badgeCore: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#facc15' },
  badgeText: { color: '#fefce8', fontSize: 11, fontWeight: '700', letterSpacing: 1.5, textTransform: 'uppercase' },

  heroTextBlock: { marginBottom: 16 },
  heroIntro: { fontSize: 18, color: COLORS.slate400, fontWeight: '400', marginBottom: 4 },
  heroName: { fontSize: 52, fontWeight: '900', color: COLORS.white, lineHeight: 58, letterSpacing: -1.5 },
  heroNameAccent: { color: COLORS.accent },
  heroTagline: { fontSize: 16, color: COLORS.slate300, fontWeight: '500', marginTop: 8 },

  heroBio: {
    fontSize: 15, color: COLORS.slate400, lineHeight: 24,
    marginBottom: 24,
  },

  statsRow: { flexDirection: 'row', gap: 12, marginBottom: 24 },
  statCard: {
    flex: 1, backgroundColor: COLORS.bgCard,
    borderRadius: 16, borderWidth: 0.5, borderColor: COLORS.bgCardBorder,
    padding: 16, alignItems: 'center',
  },
  statValue: { fontSize: 24, fontWeight: '800', color: COLORS.accent, marginBottom: 4 },
  statLabel: { fontSize: 11, color: COLORS.slate500, fontWeight: '600', textAlign: 'center' },

  avatarCard: {
    borderRadius: 24, overflow: 'hidden',
    borderWidth: 0.5, borderColor: COLORS.accentBorder,
    marginBottom: 28,
  },
  avatarGradient: { flexDirection: 'row', alignItems: 'center', padding: 20, gap: 16 },
  avatarCircle: {
    width: 64, height: 64, borderRadius: 32,
    backgroundColor: 'rgba(254,252,232,0.15)',
    borderWidth: 1.5, borderColor: COLORS.accentBorder,
    alignItems: 'center', justifyContent: 'center',
  },
  avatarInitials: { fontSize: 22, fontWeight: '800', color: COLORS.accent },
  avatarInfo: { flex: 1 },
  avatarName: { fontSize: 18, fontWeight: '800', color: COLORS.white, marginBottom: 3 },
  avatarRole: { fontSize: 12, color: COLORS.slate400, marginBottom: 8 },
  avatarStatus: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  avatarStatusDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#4ade80' },
  avatarStatusText: { fontSize: 11, color: '#4ade80', fontWeight: '600' },

  sectionBlock: { marginBottom: 28 },
  sectionLabel: { fontSize: 11, color: COLORS.slate500, fontWeight: '700', letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 12 },

  techRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  techChip: {
    paddingHorizontal: 12, paddingVertical: 6,
    borderRadius: 100,
    backgroundColor: COLORS.accentDim,
    borderWidth: 0.5, borderColor: COLORS.accentBorder,
  },
  techChipText: { fontSize: 12, color: COLORS.accent, fontWeight: '600' },

  ctaRow: { flexDirection: 'row', gap: 12, marginBottom: 24 },
  ctaPrimary: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    backgroundColor: COLORS.accent, borderRadius: 14,
    paddingVertical: 15, gap: 8,
  },
  ctaPrimaryText: { fontSize: 15, fontWeight: '800', color: COLORS.bg },
  ctaSecondary: {
    flex: 1, alignItems: 'center', justifyContent: 'center',
    backgroundColor: 'transparent', borderRadius: 14,
    borderWidth: 1, borderColor: COLORS.accentBorder,
    paddingVertical: 15,
  },
  ctaSecondaryText: { fontSize: 15, fontWeight: '700', color: COLORS.accent },

  socialRow: { flexDirection: 'row', gap: 12 },
  socialBtn: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 6, paddingVertical: 12,
    backgroundColor: COLORS.bgCard, borderRadius: 14,
    borderWidth: 0.5, borderColor: COLORS.bgCardBorder,
  },
  socialBtnText: { fontSize: 13, color: COLORS.slate300, fontWeight: '600' },
});
