import {
  Box,
  Heading,
  Image,
  Text,
  HStack,
  Tag,
  Button,
  Divider,
  VStack,
} from "@chakra-ui/react";

export const RecipePage = ({ recipe, onBack }) => {
  if (!recipe) return null;

  return (
    <Box p={6} bg="blue.50" minH="100vh" w="100%">
      <Box w={{ base: "95%", md: "800px" }} mx="auto">
        {/* Back button */}
        <Button mb={4} colorScheme="blue" onClick={onBack}>
          &larr; Back to recipes
        </Button>

        {/* Heading card */}
        <Box
          bg="blue.500"
          color="white"
          borderRadius="lg"
          p={6}
          mb={5}
          textAlign="center"
        >
          <Heading size="lg">{recipe.label}</Heading>
        </Box>

        {/* Meal type - Total cooking time - Servings */}
        <HStack justify="center" spacing={4} mb={6}>
          {recipe.mealType?.filter((mt) => mt).length > 0 && (
            <Box
              bg="blue.200"
              color="blue.800"
              px={2}
              py={0.5}
              borderRadius="md"
              fontSize="xs"
              display="inline-block"
              textTransform="capitalize"
            >
              {recipe.mealType.filter((mt) => mt).join("/")}
            </Box>
          )}
          {recipe.totalTime > 0 && (
            <Box
              bg="blue.100"
              color="blue.800"
              px={2}
              py={0.5}
              borderRadius="md"
              fontSize="xs"
            >
              Total cooking time: {recipe.totalTime} min
            </Box>
          )}
          {recipe.yield > 0 && (
            <Box
              bg="blue.100"
              color="blue.800"
              px={2}
              py={0.5}
              borderRadius="md"
              fontSize="xs"
            >
              Servings: {recipe.yield}
            </Box>
          )}
        </HStack>

        <Image
          src={recipe.image}
          alt={recipe.label}
          borderRadius="md"
          mb={4}
          mx="auto"
          boxSize={{ base: "200px", md: "300px" }}
          objectFit="cover"
        />

        {/* Dish type */}
        {recipe.dishType?.filter((dt) => dt).length > 0 && (
          <Text
            fontSize="sm"
            mb={2}
            textAlign="center"
            textTransform="capitalize"
          >
            <strong>Dish type:</strong>{" "}
            {recipe.dishType.filter((dt) => dt).join(", ")}
          </Text>
        )}

        {/* Diet label */}
        {recipe.dietLabels?.filter((dl) => dl).length > 0 && (
          <Box
            bg="green.200"
            color="green.800"
            px={2}
            py={1}
            borderRadius="md"
            fontSize="xs"
            mb={2}
            textAlign="center"
          >
            {recipe.dietLabels.filter((dl) => dl).join(", ")}
          </Box>
        )}

        {/* Cautions */}
        {recipe.cautions?.length > 0 && (
          <Box
            bg="red.400"
            color="white"
            px={2}
            py={1}
            borderRadius="md"
            fontSize="xs"
            mb={4}
            textAlign="center"
          >
            <strong>Cautions:</strong> {recipe.cautions.join(", ")}
          </Box>
        )}

        {/* Health labels */}
        <HStack spacing={2} justify="center" mb={4}>
          {recipe.healthLabels?.includes("Vegan") && (
            <Tag colorScheme="green">Vegan</Tag>
          )}
          {recipe.healthLabels?.includes("Vegetarian") && (
            <Tag colorScheme="yellow">Vegetarian</Tag>
          )}
        </HStack>

        <Divider mb={4} />

        {/* Ingredients */}
        <Box mb={4}>
          <Heading size="md" mb={2}>
            Ingredients
          </Heading>
          <VStack align="start" spacing={1}>
            {recipe.ingredientLines.map((line, index) => (
              <Text key={index} fontSize="sm">
                • {line}
              </Text>
            ))}
          </VStack>
        </Box>

        <Divider mb={4} />

        {/* Total Nutrients */}
        <Box>
          <Heading size="md" mb={2}>
            Nutritional Information
          </Heading>
          <VStack align="start" spacing={1}>
            {recipe.totalNutrients?.ENERC_KCAL && (
              <Text fontSize="sm">
                Energy: {Math.round(recipe.totalNutrients.ENERC_KCAL.quantity)}{" "}
                kcal
              </Text>
            )}
            {recipe.totalNutrients?.PROCNT && (
              <Text fontSize="sm">
                Protein: {Math.round(recipe.totalNutrients.PROCNT.quantity)} g
              </Text>
            )}
            {recipe.totalNutrients?.FAT && (
              <Text fontSize="sm">
                Fat: {Math.round(recipe.totalNutrients.FAT.quantity)} g
              </Text>
            )}
            {recipe.totalNutrients?.CHOCDF && (
              <Text fontSize="sm">
                Carbs: {Math.round(recipe.totalNutrients.CHOCDF.quantity)} g
              </Text>
            )}
            {recipe.totalNutrients?.CHOLE && (
              <Text fontSize="sm">
                Cholesterol: {Math.round(recipe.totalNutrients.CHOLE.quantity)}{" "}
                mg
              </Text>
            )}
            {recipe.totalNutrients?.NA && (
              <Text fontSize="sm">
                Sodium: {Math.round(recipe.totalNutrients.NA.quantity)} mg
              </Text>
            )}
          </VStack>
        </Box>
      </Box>
    </Box>
  );
};
