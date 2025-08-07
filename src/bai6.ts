type Product = {
    id: string;
    name: string;
    price: number;
    category: {
        id: string;
        name: string;
    };
    discount?: number; 
};

let listProduct: Product[] = [
    {
        id: "P01",
        name: "Áo thun",
        price: 200000,
        category: { id: "C1", name: "Thời trang" },
        discount: 10
    },
    {
        id: "P02",
        name: "Giày thể thao",
        price: 800000,
        category: { id: "C2", name: "Giày dép" }
    },
    {
        id: "P03",
        name: "Balo laptop",
        price: 500000,
        category: { id: "C3", name: "Phụ kiện" },
        discount: 5
    }
];

function getFinalPrice(product: Product): number {
    if (product.discount) {
        return product.price * (1 - product.discount / 100);
    }
    return product.price;
}

function printProductInfo(product: Product): void {
    console.log(`Sản phẩm: ${product.name}`);
    console.log(`Danh mục: ${product.category.name}`);
    console.log(`Giá gốc: ${product.price} VND`);
    if (product.discount) {
        console.log(`Giảm giá: ${product.discount}%`);
        console.log(`Giá sau giảm: ${getFinalPrice(product)} VND`);
    } else {
        console.log("Không có giảm giá");
    }
    console.log("-------------------------");
}
