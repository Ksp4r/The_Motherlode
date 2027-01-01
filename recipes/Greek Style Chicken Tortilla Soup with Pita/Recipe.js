const recipeData = {"title":"Greek Style Chicken Tortilla Soup with Pita","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






new header(`Greek Style Chicken Tortilla Soup with Pita`,`Main`,`This Greek-Style chicken tortilla soup is ready in under 60 minutes. Juicy chicken thighs, Mediterranean flavors, simmered in a flavorful tomato base, will become your favorite weeknight comfort food. Top it with crunchy homemade pita chips, Greek yogurt, and a squeeze of lemon for a restaurant-worthy meal at home.`);

i = new serving('Yield', 6, 'Serves');

 i = new info('Derivative', 'Dimitra’s Dishes');

i = new ingredient('');
i.add(1000, 'g boneless chicken thigh');
i.add(4, ' tbsp olive oil');
i.add(1, ' medium onion<note-ref>, finely chopped</note-ref>');
i.add(2, ' stalks celery<note-ref>, diced</note-ref>');
i.add(2, ' carrots<note-ref>, diced</note-ref>');
i.add(3, ' cloves garlic<note-ref>, grated</note-ref>');
i.add('Salt and pepper<note-ref>, to taste</note-ref>');
i.add(1, ' tbsp ketchup');
i.add(1, ' tsp dried thyme / oregano');
i.add(0.25, ' tsp chilli flakes');
i.add(795, 'g tomato <note-ref>, pureed</note-ref>');
i.add(4, ' cups low-sodium chicken broth');
i.add(425, 'g chickpeas<note-ref>, rinsed and drained</note-ref>');
i.add(2, ' roasted chillies<note-ref>, diced</note-ref>');

i = new ingredient('Toppings:');
i.add('Chopped fresh parsley');
i.add('Thinly sliced scallions');
i.add('Greek yoghurt / sour cream');
i.add('Lemon wedges');
i.add('Pita chips');
i.add('Crumbled feta');
i.add('Olives');

m = new method('');
m.add('Season the chicken on both sides with salt and pepper. Heat the oil in a pot over medium heat and add the chicken. Brown for 5 minutes on each side. Transfer the chicken to a plate and set aside.');
m.add('Add the onion, celery, and carrots to the pot and season lightly with salt. Cook over medium heat until soft and golden. <note-ref>About 10 minutes.</note-ref>');
m.add('Add the garlic and warm through 30 seconds. Add the ketchup, pureed tomatoes, chicken, and the remaining ingredients <note-ref>(Except toppings)</note-ref>. Bring to a boil and reduce the heat to medium-low. Cook for 15-20 minutes.');
m.add('Remove the chicken from the soup, chop it and add it back into the pot. Taste and adjust the seasoning if needed.');
m.add('While the soup is cooking, bake the pita chips. Serve the soup with your favorite toppings.');

n = new notes();
n.add('Add more chicken broth for a thinner, more brothy soup. Adjust the seasoning if you add extra broth.');
n.add('The soup keeps fresh in an airtight container stored in the refrigerator for up to 5 days, or frozen up to 3 months.');



