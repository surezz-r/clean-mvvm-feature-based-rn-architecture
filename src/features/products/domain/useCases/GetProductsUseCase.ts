import { ProductRepository } from "../repositories/ProductRepository";
import { Product } from "../entities/Product";

export class GetProductsUseCase {

    constructor(
        private repository: ProductRepository
    ) {}

    async execute(): Promise<Product[]> {
        const products = await this.repository.getProducts()

        return products.filter(product => product.stock > 0)
    }
}