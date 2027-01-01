const recipeData = {"title":"Japanese Fish in Vinaigrette","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Japanese Fish in Vinaigrette`,`Main`,`Rarely found outside of Japan, it’s hard to believe you can make this delicious dish in just 15 minutes.`);
	
i = new info('Prep Time', '5 min');
	
i = new info('Cook Time', '10 min');
	
i = new serving('Yield', 4, 'Serves');
	
i = new info('Derivative','RecipeTin Eats');
	
i = new ingredient('Fish:');
	i.add(600, 'g swordfish<note-ref>, or other firm white fish</note-ref>');
	i.add(1, ' tsp soy sauce');
	i.add(1, ' tsp sake');
	i.add(1, ' pinch salt');
	i.add(2, ' tbsp flour');
	i.add(4, ' tbsp cooking oil');
	
i = new ingredient('Sauce:');
	i.add(1, ' clove garlic<note-ref>, grated</note-ref>');
	i.add(1, ' tsp grated fresh ginger');
	i.add(4, ' tbsp soy sauce');
	i.add(6, ' tbsp rice vinegar');
	i.add(2, ' tsp sugar');
	i.add(2/3, ' cup shallots<note-ref>, finely sliced</note-ref>');
	
m = new method('');
	m.add('Combine fish with soy sauce, sake and a pinch of salt and leave to marinade for few minutes.');
	m.add('Combine all the sauce ingredients <note-ref>, except the shallots,</note-ref> and mix well to dissolve the sugar.');
	m.add('Remove from marinade and pat dry. Then cut it into bite size pieces and coat pieces lightly with flour.');
	m.add('Heat oil in pan over medium high heat, place the fish into the pan and cook until golden brown. Then turn and cook other side until golden brown.');
	m.add('Remove fish from pan and place straight into the sauce. Add shallots and gently coat fish with the sauce.');
	m.add('You can serve immediately or leave to marinade for 15 to 30 minutes.');
	m.add('Delicious served warm or at room temperature.');	
	


