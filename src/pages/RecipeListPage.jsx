import { useState } from "react";
import {
  Center,
  Heading,
  Image,
  Box,
  Text,
  Tag,
  SimpleGrid,
  Input,
  Checkbox,
  CheckboxGroup,
  Stack,
  HStack,
} from "@chakra-ui/react";
import { data } from "../utils/data";

export const RecipeListPage = ({ onSelectRecipe }) => {
  const [searchText, setSearchText] = useState("");
  const [selectedLabels, setSelectedLabels] = useState([]);

  const healthOptions = [
    "Vegan",
    "Vegetarian",
    "Pescatarian",
    "Gluten-Free",
    "Sesame-Free",
  ];

  // Filter recipes
  const filteredRecipes = data.hits.filter((hit) => {
    const recipe = hit.recipe;
    const matchesName = recipe.label
      .toLowerCase()
      .includes(searchText.toLowerCase());
    const matchesLabels =
      selectedLabels.length === 0 ||
      selectedLabels.every((label) => recipe.healthLabels?.includes(label));
    return matchesName && matchesLabels;
  });

  return (
    <Center p={6} bg="blue.50" minH="100vh" w="100%">
      <Box w={{ base: "95%", md: "800px" }}>
        {/* Heading */}
        <Heading size="xl" color="blue.600" mb={6} textAlign="center">
          Recipe App
        </Heading>

        {/* Search input */}
        <Box w={{ base: "100%", md: "300px" }} mx="auto" mb={4}>
          <Input
            placeholder="Search recipes by name..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            focusBorderColor="blue.500"
            bg="blue.50"
            borderColor="blue.500"
            variant="outline"
            w="100%"
            _hover={{ borderColor: "blue.500" }}
          />
        </Box>

        {/* Health label filters */}
        <CheckboxGroup
          colorScheme="blue"
          value={selectedLabels}
          onChange={setSelectedLabels}
        >
          <Stack
            direction={{ base: "column", md: "row" }} // column mobile, row desktop
            spacing={3}
            mb={6}
            justify={{ base: "flex-start", md: "center" }}
            align={{ base: "flex-start", md: "center" }}
          >
            {healthOptions.map((label) => (
              <Checkbox
                key={label}
                value={label}
                borderColor="blue.500"
                borderRadius="md"
                px={3}
                py={1}
                fontWeight="bold"
                _checked={{
                  bg: "blue.200",
                  color: "white",
                  borderColor: "blue.500",
                }}
              >
                {label}
              </Checkbox>
            ))}
          </Stack>
        </CheckboxGroup>

        {/* Recipe grid */}
        <SimpleGrid columns={{ base: 1, sm: 2, md: 4 }} spacing={6}>
          {filteredRecipes.map((hit) => {
            const recipe = hit.recipe;
            return (
              <Box
                key={recipe.label}
                borderRadius="lg"
                p={4}
                cursor="pointer"
                bg="blue.500"
                color="white"
                _hover={{ bg: "blue.600" }}
                textAlign="center"
                transition="0.3s"
                onClick={() => onSelectRecipe(recipe)}
              >
                <Image
                  src={recipe.image}
                  alt={recipe.label}
                  boxSize={{ base: "160px", md: "220px" }}
                  objectFit="cover"
                  borderRadius="md"
                  mx="auto"
                  mb={3}
                />

                {/* Meal/Dish type */}
                <Box
                  bg="blue.200"
                  color="blue.800"
                  px={2}
                  py={0.5}
                  borderRadius="md"
                  fontSize="xs"
                  mb={1}
                  textTransform="capitalize"
                  display="inline-block"
                >
                  {recipe.mealType?.join("/")}
                </Box>

                <Heading size="md" mb={2}>
                  {recipe.label}
                </Heading>

                <Text fontSize="sm" mb={2}>
                  <strong>Dish type:</strong> {recipe.dishType?.join(", ")}
                </Text>

                {recipe.dietLabels?.length > 0 && (
                  <Box
                    bg="green.200"
                    color="green.800"
                    px={2}
                    py={1}
                    borderRadius="md"
                    fontSize="xs"
                    mb={2}
                    textAlign="center"
                    wordBreak="break-word"
                    overflowWrap="break-word"
                  >
                    {recipe.dietLabels.join(", ")}
                  </Box>
                )}

                {recipe.cautions?.length > 0 && (
                  <Box
                    bg="red.400"
                    color="white"
                    px={2}
                    py={1}
                    borderRadius="md"
                    fontSize="xs"
                    mb={2}
                    textAlign="center"
                  >
                    <strong>Cautions:</strong> {recipe.cautions.join(", ")}
                  </Box>
                )}

                <HStack spacing={2} justify="center">
                  {recipe.healthLabels?.includes("Vegan") && (
                    <Tag
                      colorScheme="green"
                      variant="solid"
                      _hover={{ opacity: 0.8, cursor: "pointer" }}
                    >
                      Vegan
                    </Tag>
                  )}
                  {recipe.healthLabels?.includes("Vegetarian") && (
                    <Tag
                      colorScheme="yellow"
                      variant="solid"
                      _hover={{ opacity: 0.8, cursor: "pointer" }}
                    >
                      Vegetarian
                    </Tag>
                  )}
                </HStack>
              </Box>
            );
          })}
        </SimpleGrid>
      </Box>
    </Center>
  );
};
