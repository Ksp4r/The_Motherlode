const recipeData = {"title":"Chinese Egg Drop Soup","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Chinese Egg Drop Soup`,`Main`,``);

i = new info('Prep Time', '5 min');

i = new info('Cook Time', '40 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','Marion’s Kitchen');

i = new ingredient('');
	i.add(1, ' tbsp vegetable oil');
	i.add(2, ' chicken thigh fillets');
	i.add(6, ' cups chicken stock');
	i.add(2, ' spring onions<note-ref>, bruised');
	i.add(4, 'cm piece ginger<note-ref>, sliced');
	i.add(1, ' tbsp dried shrimp');
	i.add(2, ' tbsp cornflour');
	i.add(0.25, ' tsp ground white pepper');
	i.add(1, ' tiny pinch of tumeric');
	i.add(1, ' tsp sea salt');
	i.add(4, ' eggs<note-ref>, beaten');
	i.add(1, ' tsp sesame oil');
	i.add('Finely sliced spring onion<note-ref>, for garnish');

m = new method('');
	m.add('Heat the vegetable oil in a stock pot over high heat. Add the chicken fillets and cook 3-4 minutes each side or until golden. Add the chicken broth, spring onion, ginger and dried shrimp. Bring to a simmer, then turn the heat to medium and cook for 20-25 minutes or until the chicken is cooked through. Transfer the chicken to a plate and set aside for later. Discard the ginger pieces, spring onions and dried shrimp.');
	m.add('Combine the cornflour, white pepper, turmeric, sea salt and 3 tablespoons of water in a small bowl. Whisk until cornstarch is completely dissolved. Pour into the soup and mix well.');
	m.add('Bring the soup to a gentle simmer and then drizzle the egg into the soup. Allow to set for a couple of seconds before breaking up with a spoon. Turn the heat off.');
	m.add('Drizzle over the sesame oil and sprinkle with sliced spring onion. Serve warm.');
	


