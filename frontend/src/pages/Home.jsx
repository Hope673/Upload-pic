import { Container, SimpleGrid, Spinner, Text, VStack } from "@chakra-ui/react";
import { Link } from "react-router";
import ProductCard from "../components/ProductCard";
import { useGetProductsQuery } from "../api/productApi";

const Home = () => {
  const { data: products = [], isLoading, isError } = useGetProductsQuery();

  return (
    <Container maxW="container.xl" py={12}>
      <VStack spacing={8}>
        <Text
          fontSize={"30"}
          fontWeight={"bold"}
          bgGradient={"linear(to-r, cyan.400, blue.500)"}
          bgClip={"text"}
          textAlign={"center"}
        >
          Current Products 🚀
        </Text>

        {isLoading && <Spinner size="xl" color="blue.500" />}

        {isError && (
          <Text fontSize="xl" textAlign="center" color="red.500">
            Failed to load products. Please try again.
          </Text>
        )}

        {!isLoading && !isError && (
          <>
            <SimpleGrid
              columns={{
                base: 1,
                md: 2,
                lg: 3,
              }}
              spacing={10}
              w={"full"}
            >
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </SimpleGrid>

            {products.length === 0 && (
              <Text
                fontSize="xl"
                textAlign={"center"}
                fontWeight="bold"
                color="gray.500"
              >
                No products found 😢{" "}
                <Link to={"/create"}>
                  <Text
                    as="span"
                    color="blue.500"
                    _hover={{ textDecoration: "underline" }}
                  >
                    Create a product
                  </Text>
                </Link>
              </Text>
            )}
          </>
        )}
      </VStack>
    </Container>
  );
};

export default Home;
