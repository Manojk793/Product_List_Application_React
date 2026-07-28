export const AddProduct = () => {
  return (
    <div>
        <h1>Add Product Page</h1>
        <form>
            <div>
                <label htmlFor="name">Product Name:</label> 
                </div>
                <input type="text" id="name" name="name" />
            <div>
                <label htmlFor="description">Description:</label>
                </div>
                <input type="text" id="description" name="description" />
            <div>
                <label htmlFor="imageUrl">Image URL:</label>
                </div>
                <input type="text" id="imageUrl" name="imageUrl" />
            <div>
                <label htmlFor="price">Price:</label>
                </div>
                <input type="number" id="price" name="price" />
            <button type="submit">Add Product</button>
        </form>
    </div>
                )}
