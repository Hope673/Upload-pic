import {
  Box,
  Button,
  Container,
  Heading,
  Input,
  useColorModeValue,
  useToast,
  VStack,
} from "@chakra-ui/react";
import { useState } from "react";
import { useCreateProductMutation } from "../api/productApi";
import { useNavigate } from "react-router";

const Create = () => {
  const navigate = useNavigate();
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    image: "",
  });
  const toast = useToast();

  // RTK Query mutation hook returns a trigger function and status object
  const [createProduct, { isLoading }] = useCreateProductMutation();

  const handleAddProduct = async () => {
    // 1. Keep the validation that used to live in your Zustand store
    if (!newProduct.name || !newProduct.image || !newProduct.price) {
      toast({
        title: "Error",
        description: "Please fill in all fields.",
        status: "error",
        isClosable: true,
      });
      return;
    }

    try {
      // 2. `.unwrap()` resolves to your backend JSON or throws on HTTP error
      const res = await createProduct(newProduct).unwrap();

      toast({
        title: "Success",
        description: res.message || "Product created successfully",
        status: "success",
        isClosable: true,
      });

      // Only reset the form if creation succeeded

      setNewProduct({ name: "", price: "", image: "" });
      alert("About to navigate!");
      navigate("/");
    } catch (err) {
      toast({
        title: "Error",
        description: err?.data?.message || "Failed to create product.",
        status: "error",
        isClosable: true,
      });
    }
  };

  return (
    <Container maxW={"container.sm"}>
      <VStack spacing={8}>
        <Heading as={"h1"} size={"2xl"} textAlign={"center"} mb={8}>
          Create New Product
        </Heading>

        <Box
          w={"full"}
          bg={useColorModeValue("white", "gray.800")}
          p={6}
          rounded={"lg"}
          shadow={"md"}
        >
          <VStack spacing={4}>
            <Input
              placeholder="Product Name"
              name="name"
              value={newProduct.name}
              onChange={(e) =>
                setNewProduct({ ...newProduct, name: e.target.value })
              }
            />
            <Input
              placeholder="Price"
              name="price"
              type="number"
              value={newProduct.price}
              onChange={(e) =>
                setNewProduct({ ...newProduct, price: e.target.value })
              }
            />
            <Input
              placeholder="Image URL"
              name="image"
              value={newProduct.image}
              onChange={(e) =>
                setNewProduct({ ...newProduct, image: e.target.value })
              }
            />

            <Button
              colorScheme="blue"
              onClick={handleAddProduct}
              isLoading={isLoading}
              loadingText="Adding..."
              w="full"
            >
              Add Product
            </Button>
          </VStack>
        </Box>
      </VStack>
    </Container>
  );
};

export default Create;
