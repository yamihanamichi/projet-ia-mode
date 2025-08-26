import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Camera,
  Settings,
  Heart,
  ShoppingBag,
  User,
  Sparkles,
  LogOut,
  Upload,
} from 'lucide-react-native';

export default function ProfileScreen() {
  const [userStats] = useState({
    liked: 42,
    purchased: 8,
    photos: 3,
  });

  const [userStyle] = useState({
    primary: 'Casual',
    secondary: ['Streetwear', 'Chic'],
    colors: ['Noir', 'Blanc', 'Beige'],
  });

  const uploadPhoto = () => {
    Alert.alert(
      'Ajouter une photo',
      'Choisissez une option pour ajouter une nouvelle photo de votre style',
      [
        {
          text: 'Annuler',
          style: 'cancel',
        },
        {
          text: 'Prendre une photo',
          onPress: () => console.log('Opening camera'),
        },
        {
          text: 'Galerie',
          onPress: () => console.log('Opening gallery'),
        },
      ]
    );
  };

  const logout = () => {
    Alert.alert(
      'Se déconnecter',
      'Êtes-vous sûr de vouloir vous déconnecter ?',
      [
        {
          text: 'Annuler',
          style: 'cancel',
        },
        {
          text: 'Se déconnecter',
          style: 'destructive',
          onPress: () => console.log('Logging out'),
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Mon Profil</Text>
        </View>

        {/* Profil utilisateur */}
        <View style={styles.profileSection}>
          <View style={styles.avatarContainer}>
            <Image
              source={{ uri: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200' }}
              style={styles.avatar}
            />
            <TouchableOpacity style={styles.avatarEdit}>
              <Camera size={16} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
          <Text style={styles.userName}>Marie Dupont</Text>
          <Text style={styles.userEmail}>marie.dupont@email.com</Text>
        </View>

        {/* Statistiques */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Heart size={24} color="#EC4899" />
            <Text style={styles.statNumber}>{userStats.liked}</Text>
            <Text style={styles.statLabel}>Articles aimés</Text>
          </View>
          <View style={styles.statItem}>
            <ShoppingBag size={24} color="#6366F1" />
            <Text style={styles.statNumber}>{userStats.purchased}</Text>
            <Text style={styles.statLabel}>Achats</Text>
          </View>
          <View style={styles.statItem}>
            <Upload size={24} color="#059669" />
            <Text style={styles.statNumber}>{userStats.photos}</Text>
            <Text style={styles.statLabel}>Photos</Text>
          </View>
        </View>

        {/* Style détecté */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            <Sparkles size={20} color="#6366F1" style={{ marginRight: 8 }} />
            Votre Style
          </Text>
          <View style={styles.styleContainer}>
            <View style={styles.primaryStyle}>
              <Text style={styles.primaryStyleText}>{userStyle.primary}</Text>
            </View>
            <View style={styles.secondaryStyles}>
              {userStyle.secondary.map((style, index) => (
                <View key={index} style={styles.secondaryStyle}>
                  <Text style={styles.secondaryStyleText}>{style}</Text>
                </View>
              ))}
            </View>
          </View>
          <View style={styles.colorsContainer}>
            <Text style={styles.colorsTitle}>Couleurs préférées</Text>
            <View style={styles.colorsList}>
              {userStyle.colors.map((color, index) => (
                <View key={index} style={styles.colorTag}>
                  <Text style={styles.colorTagText}>{color}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* Actions */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.actionButton} onPress={uploadPhoto}>
            <Upload size={20} color="#6366F1" />
            <Text style={styles.actionButtonText}>Ajouter une photo</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionButton}>
            <Settings size={20} color="#6B7280" />
            <Text style={styles.actionButtonText}>Paramètres</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionButton}>
            <User size={20} color="#6B7280" />
            <Text style={styles.actionButtonText}>Modifier le profil</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={[styles.actionButton, styles.logoutButton]} onPress={logout}>
            <LogOut size={20} color="#EF4444" />
            <Text style={[styles.actionButtonText, styles.logoutButtonText]}>Se déconnecter</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 24,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1F2937',
  },
  profileSection: {
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 4,
    borderColor: '#FFFFFF',
  },
  avatarEdit: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    backgroundColor: '#6366F1',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  userName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 16,
    color: '#6B7280',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  statItem: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: 20,
    paddingHorizontal: 16,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    minWidth: 80,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 4,
  },
  section: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  styleContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  primaryStyle: {
    backgroundColor: '#6366F1',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  primaryStyleText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  secondaryStyles: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  secondaryStyle: {
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  secondaryStyleText: {
    color: '#6366F1',
    fontSize: 14,
    fontWeight: '600',
  },
  colorsContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  colorsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 12,
  },
  colorsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  colorTag: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  colorTagText: {
    color: '#4B5563',
    fontSize: 14,
    fontWeight: '500',
  },
  actionButton: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  actionButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1F2937',
    marginLeft: 12,
  },
  logoutButton: {
    marginTop: 16,
  },
  logoutButtonText: {
    color: '#EF4444',
  },
});