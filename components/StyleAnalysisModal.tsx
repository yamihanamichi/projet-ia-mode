import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Modal,
  ScrollView,
} from 'react-native';
import { X, Sparkles, Shirt, Palette } from 'lucide-react-native';

interface StyleAnalysisModalProps {
  visible: boolean;
  onClose: () => void;
  analysisResult: {
    photo: string;
    detectedItems: string[];
    dominantColors: string[];
    suggestedStyle: string;
    confidence: number;
  } | null;
}

export default function StyleAnalysisModal({
  visible,
  onClose,
  analysisResult,
}: StyleAnalysisModalProps) {
  if (!analysisResult) return null;

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Analyse de votre style</Text>
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <X size={24} color="#6B7280" />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Photo analysée */}
          <View style={styles.section}>
            <Image
              source={{ uri: analysisResult.photo }}
              style={styles.analysedPhoto}
            />
          </View>

          {/* Style détecté */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Sparkles size={20} color="#6366F1" />
              <Text style={styles.sectionTitle}>Style détecté</Text>
            </View>
            <View style={styles.styleResult}>
              <Text style={styles.suggestedStyle}>
                {analysisResult.suggestedStyle}
              </Text>
              <Text style={styles.confidence}>
                Confiance: {Math.round(analysisResult.confidence * 100)}%
              </Text>
            </View>
          </View>

          {/* Articles détectés */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Shirt size={20} color="#EC4899" />
              <Text style={styles.sectionTitle}>Articles détectés</Text>
            </View>
            <View style={styles.itemsList}>
              {analysisResult.detectedItems.map((item, index) => (
                <View key={index} style={styles.detectedItem}>
                  <Text style={styles.detectedItemText}>{item}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Couleurs dominantes */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Palette size={20} color="#059669" />
              <Text style={styles.sectionTitle}>Couleurs dominantes</Text>
            </View>
            <View style={styles.colorsList}>
              {analysisResult.dominantColors.map((color, index) => (
                <View key={index} style={styles.colorItem}>
                  <View
                    style={[
                      styles.colorSwatch,
                      { backgroundColor: color.toLowerCase() },
                    ]}
                  />
                  <Text style={styles.colorName}>{color}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Actions */}
          <View style={styles.actionsSection}>
            <TouchableOpacity style={styles.primaryButton} onPress={onClose}>
              <Text style={styles.primaryButtonText}>
                Découvrir des recommandations
              </Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.secondaryButton}>
              <Text style={styles.secondaryButtonText}>
                Analyser une autre photo
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
  },
  closeButton: {
    padding: 4,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  section: {
    marginVertical: 20,
  },
  analysedPhoto: {
    width: '100%',
    height: 300,
    borderRadius: 16,
    resizeMode: 'cover',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginLeft: 8,
  },
  styleResult: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  suggestedStyle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#6366F1',
    marginBottom: 4,
  },
  confidence: {
    fontSize: 14,
    color: '#6B7280',
  },
  itemsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  detectedItem: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  detectedItemText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
  },
  colorsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  colorItem: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
    minWidth: 80,
  },
  colorSwatch: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  colorName: {
    fontSize: 12,
    fontWeight: '500',
    color: '#374151',
    textAlign: 'center',
  },
  actionsSection: {
    paddingVertical: 20,
    gap: 12,
  },
  primaryButton: {
    backgroundColor: '#6366F1',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D1D5DB',
  },
  secondaryButtonText: {
    color: '#374151',
    fontSize: 16,
    fontWeight: '600',
  },
});