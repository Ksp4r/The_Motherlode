const recipeData = {"title":"Chunky Vegetable Soup","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Chunky Vegetable Soup`,`Main`,``);

i = new info('Prep Time', '15 min');

i = new info('Cook Time', '45 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','Girl Heart Food');

i = new ingredient('');
	i.add(1400, 'g root vegetables<note-ref>, peeled and cut into 2.5cm cubes');
	i.add(5, ' cloves garlic<note-ref>, skin left on');
	i.add(1, ' tbsp fresh rosemary<note-ref>, minced, or 1 tsp dried rosemary');
	i.add(1, ' tbsp fresh thyme<note-ref>, or 1 tsp dried thyme');
	i.add(0.75, ' tsp salt and ground black pepper','for the vegetables');
	i.add(0.25, ' tsp salt and ground black pepper','for the broth');
	i.add(1, ' yellow onion<note-ref>, peeled and diced');
	i.add(3, ' tbsp olive oil','for the vegetables');
	i.add(1, ' tbsp olive oil','for the onion');
	i.add(0.5, ' tbsp olive oil', 'to grease');
	i.add(425, 'g canned no-salt-added navy beans<note-ref>, rinsed and drained');
	i.add(4.5, ' cups low sodium vegetable broth<note-ref>, depending on the consistency you want');

m = new method('');
	m.add('Preheat oven to 200&deg;C.');
	m.add('Place root veggies into a large bowl and add the olive oil, garlic, rosemary, thyme, salt and black pepper. Toss to combine.');
	m.add('Grab a large sheet pan sheet (or use two smaller ones) and spread the olive oil over to lightly grease. Spread veggies and garlic out onto the sheet pan and roast for 30 minutes or until tender, stirring halfway through cooking. Once veggies and garlic are cooked, carefully remove from the oven and set aside.');
	m.add('Then heat remaining 1 tbsp of oil in a large pot or Dutch oven over medium heat. Add diced onion and cook, stirring often, for 5 minutes or until tender.');
	m.add('Once the roasted garlic cloves are cool enough to handle, peel off skins and mash/chop the cloves.');
	m.add('Add roasted veggies to pot with onion, along with roasted garlic, beans, vegetable broth (add extra if you want a looser or thinner consistency) and remaining salt and black pepper. Stir to combine.');
	m.add('Bring to a boil, then reduce the heat (to about medium-low heat) to a simmer (we are just heating up the broth and beans at this point). Cook for 8 to 10 minutes.');
	m.add('Optional: Remove about 1 cup of soup from the pot, place into a heat-safe container and carefully blend with an immersion blender. Stir back into pot of soup.<note-ref>If you don’t have an immersion blender, just mash some with a potato masher.');
	m.add('To serve, divide the soup into bowls and garnish (if desired) with your favourite soup toppings. Enjoy!');

n = new notes();
	n.add('Some delicious veggie options here are: celery root or celeriac, turnip, rutabaga, carrot, parsnip, potato, sweet potato and butternut squash. Use a mix of your favourites!');
	n.add('Cook time of the veggies can vary, depending on exactly how large they’re cut and the variety used. Just roast until they’re fork-tender.');


