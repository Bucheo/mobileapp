import { CategoryEnum } from "@/enums/shop/category.enum";
import { findLocalProduct, findLocalProducts } from "@/lib/shop/shopCatalog";
import { getLocalLikeIds } from "@/lib/shop/shopLocalLikes";
import { PageDTO } from "@/types/shop/page.type";
import { ProductDetailDTO, ProductDTO, ProductListDTO } from "@/types/shop/product.type";
import { apiFetch, toQuery } from "./client";
import { withLocalFallback } from "./fallback";

// 상품 목록 (분류·정렬·검색어·쪽 번호). 분류가 ALL 이면 서버에 보내지 않습니다.
export const getProducts = (params: ProductListDTO = {}) => {
    const { category, sort, keyword, offset, limit } = params;
    return withLocalFallback(
        apiFetch<PageDTO<ProductDTO>>(`/babyshop/products${toQuery({
            category: category === CategoryEnum.ALL ? undefined : category,
            sort, keyword, offset, limit,
        })}`),
        async () => {
            const liked = await getLocalLikeIds();
            const page = findLocalProducts(params);
            return { ...page, items: (page.items ?? []).map((product) => ({ ...product, isLiked: liked.includes(product.id) })) };
        },
    );
};

// 상품 상세
export const getProduct = (productId: number) =>
    withLocalFallback(apiFetch<ProductDetailDTO>(`/babyshop/products/${productId}`), async () => {
        const product = findLocalProduct(productId);
        return product && { ...product, isLiked: (await getLocalLikeIds()).includes(productId) };
    });
