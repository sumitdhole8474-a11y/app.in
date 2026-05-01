import React, { useRef, useEffect } from 'react';
import {
  View, Text, StyleSheet, ScrollView, Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, ABOUT } from '@/constants/data';

function SectionHeader({ title, accent }: { title: string; accent: string }) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>
        {title} <Text style={styles.sectionAccent}>{accent}</Text>
      </Text>
      <View style={styles.sectionUnderline} />
    </View>
  );
}

function ExperienceCard({ exp }: { exp: typeof ABOUT.experience[0] }) {
  return (
    <View style={styles.expCard}>
      <View style={styles.expIconWrap}>
        <Ionicons name="briefcase" size={22} color={COLORS.accent} />
      </View>
      <View style={styles.expBody}>
        <Text style={styles.expCompany}>{exp.company}</Text>
        <Text style={styles.expRolePeriod}>{exp.role} · {exp.period}</Text>
        <View style={styles.expList}>
          {exp.description.map((d, i) => (
            <View key={i} style={styles.expListRow}>
              <View style={styles.expBullet} />
              <Text style={styles.expListText}>{d}</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

function EducationCard({ edu }: { edu: typeof ABOUT.education[0] }) {
  return (
    <View style={styles.eduRow}>
      <View style={styles.eduLeft}>
        <View style={styles.eduDot} />
        <View style={styles.eduLine} />
      </View>
      <View style={styles.eduContent}>
        <Text style={styles.eduDegree}>{edu.degree}</Text>
        <Text style={styles.eduInstitution}>{edu.institution}</Text>
        <View style={styles.eduMeta}>
          {edu.period ? <Text style={styles.eduMetaText}>{edu.period}</Text> : null}
          <View style={styles.eduGradeBadge}>
            <Text style={styles.eduGradeText}>{edu.grade}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

function CertCard({ cert }: { cert: typeof ABOUT.certifications[0] }) {
  return (
    <View style={styles.certCard}>
      <View style={styles.certIconWrap}>
        <Ionicons name="ribbon" size={18} color={COLORS.accent} />
      </View>
      <View style={styles.certBody}>
        <Text style={styles.certTitle}>{cert.title}</Text>
        <Text style={styles.certIssuer}>{cert.issuer}</Text>
      </View>
    </View>
  );
}

export default function AboutScreen() {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(24)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 700, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 700, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.glow} />
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>

            <SectionHeader title="About" accent="Me" />

            {/* Bio Card */}
            <View style={styles.bioCard}>
              <View style={styles.bioAvatarRow}>
                <View style={styles.bioAvatar}>
                  <Text style={styles.bioAvatarText}>SD</Text>
                </View>
                <View>
                  <Text style={styles.bioName}>Sumit Dhole</Text>
                  <Text style={styles.bioRole}>Full Stack Developer</Text>
                </View>
              </View>
              <Text style={styles.bioText}>{ABOUT.bio1}</Text>
              <View style={styles.bioDivider} />
              <Text style={styles.bioText}>{ABOUT.bio2}</Text>
            </View>

            {/* Experience */}
            <View style={styles.block}>
              <View style={styles.blockHeader}>
                <Ionicons name="briefcase-outline" size={18} color={COLORS.accent} />
                <Text style={styles.blockTitle}>Experience</Text>
              </View>
              {ABOUT.experience.map((exp, i) => <ExperienceCard key={i} exp={exp} />)}
            </View>

            {/* Education */}
            <View style={styles.block}>
              <View style={styles.blockHeader}>
                <Ionicons name="school-outline" size={18} color={COLORS.accent} />
                <Text style={styles.blockTitle}>Education</Text>
              </View>
              <View style={styles.eduContainer}>
                {ABOUT.education.map((edu, i) => <EducationCard key={i} edu={edu} />)}
              </View>
            </View>

            {/* Certifications */}
            <View style={styles.block}>
              <View style={styles.blockHeader}>
                <Ionicons name="ribbon-outline" size={18} color={COLORS.accent} />
                <Text style={styles.blockTitle}>Certifications</Text>
              </View>
              <View style={styles.certGrid}>
                {ABOUT.certifications.map((cert, i) => <CertCard key={i} cert={cert} />)}
              </View>
            </View>

          </Animated.View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  glow: {
    position: 'absolute', top: 80, right: -60,
    width: 220, height: 220, borderRadius: 110,
    backgroundColor: 'rgba(254,252,232,0.04)',
  },
  scroll: { paddingHorizontal: 24, paddingTop: 16, paddingBottom: 110 },

  sectionHeader: { marginBottom: 28 },
  sectionTitle: { fontSize: 36, fontWeight: '900', color: COLORS.white, letterSpacing: -0.5 },
  sectionAccent: { color: COLORS.accent },
  sectionUnderline: { width: 48, height: 3, backgroundColor: COLORS.accent, borderRadius: 2, marginTop: 8 },

  bioCard: {
    backgroundColor: COLORS.bgCard, borderRadius: 24,
    borderWidth: 0.5, borderColor: COLORS.bgCardBorder,
    padding: 24, marginBottom: 28,
  },
  bioAvatarRow: { flexDirection: 'row', alignItems: 'center', gap: 16, marginBottom: 20 },
  bioAvatar: {
    width: 56, height: 56, borderRadius: 28,
    backgroundColor: COLORS.accentDim,
    borderWidth: 1.5, borderColor: COLORS.accentBorder,
    alignItems: 'center', justifyContent: 'center',
  },
  bioAvatarText: { fontSize: 20, fontWeight: '800', color: COLORS.accent },
  bioName: { fontSize: 18, fontWeight: '800', color: COLORS.white },
  bioRole: { fontSize: 13, color: COLORS.slate400, marginTop: 2 },
  bioText: { fontSize: 14, color: COLORS.slate400, lineHeight: 22 },
  bioDivider: { height: 0.5, backgroundColor: COLORS.bgCardBorder, marginVertical: 16 },

  block: { marginBottom: 28 },
  blockHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 16 },
  blockTitle: { fontSize: 18, fontWeight: '800', color: COLORS.white },

  expCard: {
    flexDirection: 'row', gap: 16,
    backgroundColor: COLORS.bgCard, borderRadius: 20,
    borderWidth: 0.5, borderColor: COLORS.accentBorder,
    padding: 20,
  },
  expIconWrap: {
    width: 44, height: 44, borderRadius: 14,
    backgroundColor: COLORS.accentDim,
    alignItems: 'center', justifyContent: 'center',
  },
  expBody: { flex: 1 },
  expCompany: { fontSize: 16, fontWeight: '800', color: COLORS.white, marginBottom: 3 },
  expRolePeriod: { fontSize: 12, color: 'rgba(254,252,232,0.6)', marginBottom: 12 },
  expList: { gap: 6 },
  expListRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  expBullet: { width: 5, height: 5, borderRadius: 2.5, backgroundColor: COLORS.accent, marginTop: 7 },
  expListText: { fontSize: 13, color: COLORS.slate400, flex: 1, lineHeight: 20 },

  eduContainer: {
    backgroundColor: COLORS.bgCard, borderRadius: 20,
    borderWidth: 0.5, borderColor: COLORS.bgCardBorder,
    padding: 20, gap: 0,
  },
  eduRow: { flexDirection: 'row', gap: 16, marginBottom: 16 },
  eduLeft: { alignItems: 'center', width: 16 },
  eduDot: { width: 12, height: 12, borderRadius: 6, backgroundColor: COLORS.accent, marginTop: 3 },
  eduLine: { flex: 1, width: 1.5, backgroundColor: COLORS.bgCardBorder, marginTop: 4 },
  eduContent: { flex: 1, paddingBottom: 8 },
  eduDegree: { fontSize: 15, fontWeight: '700', color: COLORS.white, marginBottom: 3 },
  eduInstitution: { fontSize: 13, color: COLORS.slate400, marginBottom: 8 },
  eduMeta: { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
  eduMetaText: { fontSize: 11, color: COLORS.slate500 },
  eduGradeBadge: {
    paddingHorizontal: 10, paddingVertical: 3, borderRadius: 100,
    backgroundColor: COLORS.accentDim, borderWidth: 0.5, borderColor: COLORS.accentBorder,
  },
  eduGradeText: { fontSize: 11, color: COLORS.accent, fontWeight: '700' },

  certGrid: { gap: 10 },
  certCard: {
    flexDirection: 'row', alignItems: 'center', gap: 14,
    backgroundColor: COLORS.accentDim, borderRadius: 16,
    borderWidth: 0.5, borderColor: COLORS.accentBorder,
    padding: 16,
  },
  certIconWrap: {
    width: 36, height: 36, borderRadius: 10,
    backgroundColor: 'rgba(254,252,232,0.1)',
    alignItems: 'center', justifyContent: 'center',
  },
  certBody: { flex: 1 },
  certTitle: { fontSize: 14, fontWeight: '700', color: COLORS.white },
  certIssuer: { fontSize: 11, color: COLORS.slate500, textTransform: 'uppercase', letterSpacing: 0.5, marginTop: 2 },
});
