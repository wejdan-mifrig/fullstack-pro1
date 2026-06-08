import { createCategory, getAllCategories, getCategoryById } from "../model/categories.Model.js"

export const createCategoryController = async (req, res) => {
    const { name } = req.body
    try {
        const category = await createCategory(name)
        return res.status(201).json({ message: "created", category: category })
    } catch (error) {
        return res.status(500).json({ message: "Internal Server Error" })
    }
}

export const getAllCategoriesController = async (req, res) => {
    try {
        const categories = await getAllCategories()
        if (categories.length === 0) {
            return res.status(200).json({ message: "no categories yet", categories: [] })
        }
        return res.status(200).json({ message: "categories", categories: categories })
    } catch (error) {
        return res.status(500).json({ message: "Internal Server Error" })
    }
}

export const getCategoryByIdController = async (req, res) => {
    try {
        const id = req.params.id
        const category = await getCategoryById(id)
        if (!category) {
            return res.status(404).json({ message: "category not found" })
        }
        return res.status(200).json({ message: "category", category: category })
    } catch (error) {
        return res.status(500).json({ message: "Internal Server Error" })
    }
}