import{ asyncHandler} from "../middleware/asyncHandler.Middleware.js"
import { createMenuItem, getAllMenuItems } from "../model/menu.Model.js"

export const createMenuItemController = asyncHandler(async (req, res) => {
    try {
        const { name, description, image,category_id } = req.body
        const menuItem = await createMenuItem({ name, description, image,category_id   })
        if (!menuItem) {
            return res.status(400).json({ message: "not created" })
        }
        return res.status(201).json({ message: "created done", menuItem: menuItem })
    } catch (error) {
        return res.status(500).json({ message: "internal server error" })
    }
})

export const getAllMenuItemController = asyncHandler(async (req, res) => {
    try {
        const menuItem = await getAllMenuItems()
        if (!menuItem) {
            return res.status(200).json({ message: "no items yet", menuItem: [] })
        }
        return res.status(200).json({ message: "fetch done", menuItem: menuItem })
    } catch (error) {
        return res.status(500).json({ message: "internal server error" })
    }
})