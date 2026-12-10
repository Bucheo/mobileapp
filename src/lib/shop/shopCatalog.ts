import { CategoryEnum } from "@/enums/shop/category.enum";
import { ProductSortEnum } from "@/enums/shop/product.enum";
import { PageDTO } from "@/types/shop/page.type";
import { ProductDetailDTO, ProductDTO, ProductListDTO } from "@/types/shop/product.type";
import catalog from "./shopCatalog.json";

// 개발용 상품 데이터: 서버가 꺼져 있어도 화면을 확인할 수 있게 합니다.
// 상품 정보는 backapp/data/shop/shop_products.json, 평점·리뷰 수는 frontapp 의 값입니다.
const PRODUCTS: ProductDetailDTO[] = catalog;

// 인기순은 웹(frontapp)의 TOP 10 순서를 따릅니다.
const POPULAR_IDS = [1, 3, 6, 7, 8, 5, 9, 4, 2, 10, 11, 13, 14, 15, 12];

const SORTER: Record<ProductSortEnum, (a: ProductDTO, b: ProductDTO) => number> = {
    [ProductSortEnum.POPULAR]: (a, b) => POPULAR_IDS.indexOf(a.id) - POPULAR_IDS.indexOf(b.id),
    [ProductSortEnum.LATEST]: (a, b) => b.id - a.id,
    [ProductSortEnum.PRICE_LOW]: (a, b) => a.price - b.price,
    [ProductSortEnum.PRICE_HIGH]: (a, b) => b.price - a.price,
};

// 서버의 상품 목록 API 와 같은 조건(분류·검색어·정렬·쪽 나누기)으로 고릅니다.
export const findLocalProducts = ({ category, sort = ProductSortEnum.POPULAR, keyword, offset = 0, limit = 20 }: ProductListDTO): PageDTO<ProductDTO> => {
    const word = keyword?.toLowerCase();
    const found = PRODUCTS
        .filter((product) => !category || category === CategoryEnum.ALL || product.category === category)
        .filter((product) => !word || `${product.name} ${product.seller}`.toLowerCase().includes(word))
        .sort(SORTER[sort]);

    return { total_count: found.length, total_pages: Math.max(1, Math.ceil(found.length / limit)), offset, limit, items: found.slice(offset, offset + limit) };
};

export const findLocalProduct = (productId: number) => PRODUCTS.find(({ id }) => id === productId);
