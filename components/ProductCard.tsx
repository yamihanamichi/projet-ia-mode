import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Heart, ShoppingBag, ExternalLink } from 'lucide-react-native';

const { width: screenWidth } = Dimensions.get('window');

interface Product {
  id: number;
  name: string;
  brand: string;
  price: string;
  image: string;
  style: string;
  category: string;
  shopUrl?: string;
}

interface ProductCardProps {
  product: Product;
  onLike?: (product: Product) => void;
  onShop?: (product: Product) => void;
  showActions?: boolean;
}

export default function ProductCard({
  product,
  onLike,
  onShop,
  showActions = true,
}: ProductCardProps) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: product.image }} style={styles.cardImage} />
      
      {/* Gradient overlay pour le texte */}
      <View style={styles.gradientOverlay} />
      
      <View style={styles.cardContent}>
        <Text style={styles.itemName}>{product.name}</Text>
        <Text style={styles.itemBrand}>{product.brand}</Text>
        
        <View style={styles.bottomRow}>
          <Text style={styles.itemPrice}>{product.price}</Text>
          <View style={styles.tags}>
            <View style={styles.styleTag}>
              <Text style={styles.styleTagText}>{product.style}</Text>
            </View>
            <View style={styles.categoryTag}>
              <Text style={styles.categoryTagText}>{product.category}</Text>
            </View>
          </View>
        </View>

        {showActions && (
          <View style={styles.actionsContainer}>
            <TouchableOpacity
              style={styles.likeButton}
              onPress={() => onLike?.(product)}
            >
              <Heart size={20} color="#EC4899" />
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.shopButton}
              onPress={() => onShop?.(product)}
            >
              <ShoppingBag size={20} color="#FFFFFF" />
              <Text style={styles.shopButtonText}>Acheter</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.linkButton}>
              <ExternalLink size={20} color="#6B7280" />
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: screenWidth - 48,
    height: 520,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 15,
    overflow: 'hidden',
  },
  cardImage: {
    width: '100%',
    height: '65%',
    resizeMode: 'cover',
  },
  gradientOverlay: {
    position: 'absolute',
    top: '55%',
    left: 0,
    right: 0,
    height: '20%',
    backgroundColor: 'transparent',
  },
  cardContent: {
    flex: 1,
    padding: 20,
    justifyContent: 'space-between',
  },
  itemName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 4,
    lineHeight: 24,
  },
  itemBrand: {
    fontSize: 16,
    color: '#6B7280',
    fontWeight: '500',
    marginBottom: 12,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 16,
  },
  itemPrice: {
    fontSize: 22,
    fontWeight: '800',
    color: '#059669',
  },
  tags: {
    flexDirection: 'row',
    gap: 6,
  },
  styleTag: {
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  styleTagText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#6366F1',
  },
  categoryTag: {
    backgroundColor: '#F0FDF4',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  categoryTagText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#059669',
  },
  actionsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  likeButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FDF2F8',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FBCFE8',
  },
  shopButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#6366F1',
    paddingVertical: 12,
    borderRadius: 12,
    gap: 8,
  },
  shopButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  linkButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F9FAFB',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
});