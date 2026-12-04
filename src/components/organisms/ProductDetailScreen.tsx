import GrapesVectorSvg from "@/assets/expo.icon/Assets/grapes-vector.svg";
import ProductCharacteristics from "@/components/molecules/ProductCharacteristics";
import ProductDescription from "@/components/molecules/ProductDescription";
import ProductHeader from "@/components/molecules/ProductHeader";
import ProductPrice from "@/components/molecules/ProductPrice";
import Quote from "@/components/molecules/Quote";
import { ProductByIdResponse } from "@/api/types/api-types";
import { ThemedText } from "@/components/atoms/ThemedText";
import { useAuth } from "@/contexts/AuthContext";
import { useFavorites } from "@/contexts/FavoritesContext";
import { useProductCart } from "@/contexts/ProductCartContext";
import { router } from "expo-router";
import { ScrollView, TouchableOpacity, View } from "react-native";

interface ProductDetailScreenProps {
  product: ProductByIdResponse;
}

export default function ProductDetailScreen({ product }: ProductDetailScreenProps) {
  const { addToCart } = useProductCart();
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const { user, showLogin } = useAuth();

  function handleFavoritePress() {
    if (!user) {
      showLogin();
      return;
    }
    if (isFavorite(product.id)) {
      removeFavorite(product.id);
    } else {
      addFavorite({
        id: product.id,
        name: product.name,
        imageUrl: product.imageUrl,
        price: product.price,
        categoryId: 0,
      });
    }
  }

  function handleAddToCart(quantity: number) {
    addToCart({
      id: product.id.toString(),
      name: product.name,
      imageUrl: product.imageUrl,
      categoryId: 0,
      price: product.price,
      description: product.description ?? undefined,
      Quantity: quantity,
    });
  }

  return (
    <View className="flex-1 bg-[#4A1628]">
      <TouchableOpacity
        onPress={() => router.navigate('/(tabs)/products')}
        className="absolute top-[50px] left-4 z-10 bg-black/30 rounded-full p-2"
      >
        <ThemedText weight="bold" className="text-white text-xl px-1">←</ThemedText>
      </TouchableOpacity>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerClassName="grow"
        bounces={true}
      >
        <ProductHeader imageUrl={product.imageUrl} name={product.name} />

        <View className="bg-white px-5 pt-10 pb-2 overflow-hidden">
          <View className="absolute right-0 top-[100px] opacity-[0.85]">
            <GrapesVectorSvg width={80} height={200} />
          </View>

          {product.description && (
            <ProductDescription
              description={product.description}
              isFavorite={isFavorite(product.id)}
              onFavoritePress={handleFavoritePress}
            />
          )}

          <View className="mr-[54px]">
            {product.features && product.features.length > 0 && (
              <ProductCharacteristics characteristics={product.features} />
            )}

            {product.specifications && (
              <View className="mb-4">
                <ThemedText weight="bold" className="text-lg mb-2 text-[#33232C]">
                  Especificaciones
                </ThemedText>
                <ThemedText weight="regular" className="text-base leading-6 text-[#33232C]">
                  {product.specifications}
                </ThemedText>
              </View>
            )}

            <ProductPrice price={product.price} />
          </View>
        </View>

        <View className="flex-1">
          <Quote productName={product.name} onAddToCart={handleAddToCart} />
        </View>
      </ScrollView>
    </View>
  );
}
