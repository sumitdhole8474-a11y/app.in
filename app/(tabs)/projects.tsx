import React, { useRef, useEffect } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Linking, Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, PROJECTS } from '@/constants/data';

type Project = typeof PROJECTS[0];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, delay: index * 150, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 600, delay: index * 150, useNativeDriver: true }),
    ]).start();
  }, []);

  const openLink = (url: string | null) => {
    if (url && url !== '#') Linking.openURL(url);
  };

  return (
    <Animated.View style={[styles.cardWrap, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
      {project.featured && (
        <View style={styles.featuredBadge}>
          <Text style={styles.featuredText}>⭐ Featured</Text>
        </View>
      )}
      <View style={styles.card}>
        {/* Card Header */}
        <View style={styles.cardHeader}>
          <View style={styles.emojiWrap}>
            <Text style={styles.emoji}>{project.emoji}</Text>
          </View>
          <View style={styles.cardLinks}>
            <TouchableOpacity
              style={[styles.linkBtn, !project.githubUrl || project.githubUrl === '#' ? styles.linkBtnDisabled : {}]}
              onPress={() => openLink(project.githubUrl ?? null)}
            >
              <Ionicons name="logo-github" size={16} color={project.githubUrl && project.githubUrl !== '#' ? COLORS.slate300 : COLORS.slate600} />
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.linkBtn, !project.liveUrl ? styles.linkBtnDisabled : {}]}
              onPress={() => openLink(project.liveUrl)}
            >
              <Ionicons name="open-outline" size={16} color={project.liveUrl ? COLORS.slate300 : COLORS.slate600} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Card Body */}
        <Text style={styles.cardTitle}>{project.title}</Text>
        <Text style={styles.cardDesc}>{project.description}</Text>

        {/* Tech Tags */}
        <View style={styles.techTags}>
          {project.tech.map((t) => (
            <View key={t} style={styles.techTag}>
              <Text style={styles.techTagText}>{t}</Text>
            </View>
          ))}
        </View>
      </View>
    </Animated.View>
  );
}

export default function ProjectsScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.glow} />
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

          {/* Header */}
          <View style={styles.pageHeader}>
            <Text style={styles.pageTitle}>
              Academic <Text style={styles.pageTitleAccent}>Projects</Text>
            </Text>
            <View style={styles.underline} />
            <Text style={styles.pageSubtitle}>Things I've built that matter</Text>
          </View>

          {/* Project Count */}
          <View style={styles.countRow}>
            <View style={styles.countBadge}>
              <Ionicons name="code-slash" size={14} color={COLORS.accent} />
              <Text style={styles.countText}>{PROJECTS.length} Projects</Text>
            </View>
          </View>

          {/* Cards */}
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}

          {/* More On GitHub */}
          <TouchableOpacity
            style={styles.githubCta}
            onPress={() => Linking.openURL('https://github.com/sumitdhole8474-a11y')}
            activeOpacity={0.85}
          >
            <Ionicons name="logo-github" size={20} color={COLORS.bg} />
            <Text style={styles.githubCtaText}>More on GitHub</Text>
          </TouchableOpacity>

        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  glow: {
    position: 'absolute', top: 100, left: -80,
    width: 240, height: 240, borderRadius: 120,
    backgroundColor: 'rgba(254,252,232,0.04)',
  },
  scroll: { paddingHorizontal: 24, paddingTop: 16, paddingBottom: 110 },

  pageHeader: { marginBottom: 20 },
  pageTitle: { fontSize: 36, fontWeight: '900', color: COLORS.white, letterSpacing: -0.5 },
  pageTitleAccent: { color: COLORS.accent },
  underline: { width: 48, height: 3, backgroundColor: COLORS.accent, borderRadius: 2, marginTop: 8, marginBottom: 10 },
  pageSubtitle: { fontSize: 14, color: COLORS.slate500 },

  countRow: { marginBottom: 20 },
  countBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    alignSelf: 'flex-start',
    paddingHorizontal: 12, paddingVertical: 6, borderRadius: 100,
    backgroundColor: COLORS.accentDim, borderWidth: 0.5, borderColor: COLORS.accentBorder,
  },
  countText: { fontSize: 12, color: COLORS.accent, fontWeight: '700' },

  cardWrap: { marginBottom: 20 },
  featuredBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12, paddingVertical: 5, borderRadius: 100,
    backgroundColor: 'rgba(250,204,21,0.15)',
    borderWidth: 0.5, borderColor: 'rgba(250,204,21,0.3)',
    marginBottom: 8,
  },
  featuredText: { fontSize: 11, color: '#facc15', fontWeight: '700' },

  card: {
    backgroundColor: COLORS.bgCard, borderRadius: 24,
    borderWidth: 0.5, borderColor: COLORS.bgCardBorder,
    padding: 24,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 },
  emojiWrap: {
    width: 52, height: 52, borderRadius: 16,
    backgroundColor: COLORS.accentDim,
    borderWidth: 0.5, borderColor: COLORS.accentBorder,
    alignItems: 'center', justifyContent: 'center',
  },
  emoji: { fontSize: 26 },
  cardLinks: { flexDirection: 'row', gap: 8 },
  linkBtn: {
    width: 36, height: 36, borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 0.5, borderColor: COLORS.bgCardBorder,
    alignItems: 'center', justifyContent: 'center',
  },
  linkBtnDisabled: { opacity: 0.4 },

  cardTitle: { fontSize: 20, fontWeight: '800', color: COLORS.white, marginBottom: 10, lineHeight: 26 },
  cardDesc: { fontSize: 14, color: COLORS.slate400, lineHeight: 22, marginBottom: 18 },

  techTags: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  techTag: {
    paddingHorizontal: 10, paddingVertical: 5, borderRadius: 100,
    backgroundColor: COLORS.accentDim,
    borderWidth: 0.5, borderColor: COLORS.accentBorder,
  },
  techTagText: { fontSize: 11, color: COLORS.accent, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5 },

  githubCta: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 10, backgroundColor: COLORS.accent,
    borderRadius: 16, paddingVertical: 16, marginTop: 8,
  },
  githubCtaText: { fontSize: 15, fontWeight: '800', color: COLORS.bg },
});
