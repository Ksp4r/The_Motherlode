const recipeData = {"title":"Chicken Shawarma","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Chicken Shawarma`,`Main`,`The smell when this is cooking is outrageous! The marinade is very quick to prepare and the chicken can be frozen in the marinade, then defrosted prior to cooking. Best cooked on the outdoor grill / BBQ, but I usually make it on the stove.`);

i = new info('Prep Time', '10 min');

i = new info('Cook Time', '10 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('');
	i.add(1000, 'g chicken thigh fillets<note-ref>, skinless, boneless, Note 3</note-ref>');

i = new ingredient('Marinade:');
	i.add(1, ' large clove garlic<note-ref>, minced</note-ref>');
	i.add(1, ' tbsp ground coriander');
	i.add(1, ' tbsp ground cumin');
	i.add(1, ' tbsp ground cardamon');
	i.add(1, ' tsp ground cayenne pepper<note-ref>, &frac12; for less spice</note-ref>');
	i.add(2, ' tsp smoked paprika');
	i.add(2, ' tsp salt');
	i.add('Black pepper');
	i.add(2, ' tbsp lemon juice');
	i.add(3, ' tbsp olive oil');

i = new ingredient('Yoghurt Sauce:');
	i.add(260, 'g Greek yoghurt');
	i.add(1, ' clove garlic<note-ref>, crushed</note-ref>');
	i.add(1, ' tsp cumin');
	i.add(1, ' squeeze lemon juice');
	i.add('Salt and pepper');

i = new ingredient('To Serve:');
	i.add(5, ' flatbreads');
	i.add('Sliced lettuce');
	i.add('Tomato slices');
	i.add('Red onion<note-ref>, finely sliced</note-ref>');
	i.add('Cheese<note-ref>, shredded, optional</note-ref>');
	i.add('Hot sauce of choice<note-ref>, option</note-ref>');

m = new method('');
	m.add('Combine the marinade ingredients in a large ziplock bag. Add the chicken, seal, the massage from the outside with your hands to make sure each piece is coated. Marinate 24 hours (minimum 3 hours).');
	m.add('Combine the Yogurt Sauce ingredients in a bowl and mix. Cover and put in the fridge until required (it will last for 3 days in the fridge).');
	m.add('Heat a large non-stick skillet with 1 tbsp of oil over medium high heat, or lightly brush a BBQ hotplate/grills with oil and heat to medium high.<note-ref> Note 4.</note-ref>');
	m.add('Place chicken in the skillet or on the grill and cook the first side for 4-5 minutes until nicely charred. Turn and cook the other side for 3-4 minutes (the 2nd side takes less time).');
	m.add('Remove chicken from the grill and cover loosely with foil. Set aside to rest for 5 minutes.');

m = new method('To Serve:');
	m.add('Slice chicken and pile onto platter alongside flatbreads, salad and the Yoghurt Sauce.');
	m.add('To make a wrap, get a piece of flatbread and smear with Yoghurt Sauce. Top with a bit of lettuce and tomato and Chicken Shawarma. Roll up and enjoy!');

n = new notes();
	n.add('<strong>Make Ahead:</strong> Pop the marinade and chicken in a ziplock bag and freeze straight away. Then as it defrosts, it will marinate! This also works well made ahead, which I recently did when I made this for 50 people as part of a multi-course meal. I grilled it in the morning and cut it up. Then prior to serving it was just heated up in the microwave. Toss it with the juices pooled at the bottom of the dish and no one will guess it was cooked earlier in the day!');
	n.add('If using large lebanese bread (diameter is almost 30cm), you need around 300g of chicken per person (raw) to fully fill them out without tucking the ends in. 200 - 250g per person seems to be enough on average, but I always end up providing more!');
	n.add('I use 6 pieces of chicken, approx. 150g each.');
	n.add('<strong>Chicken breast:</note-ref> I feel strongly that this is best made with thigh because it’s got more fat so you get beautiful caramelisation. But it’s still super tasty made with chicken breast.  The best way is to cut them in half horizontally to make 2 thin steaks no thicker than 1cm each. If needed, pound lightly. Marinate per recipe.  Then cook on a high heat (not medium high per recipe) for just 2 minutes on each side until golden. They will be juicy and beautiful inside!');
	n.add('<strong>Baking:<strong> Cooking on a BBQ or stove is best to get the caramelisation. Baking doesn’t yield quite the same flavour - but still very good! Bake at 220&deg;C for 20-25 minutes until browned.');

n = new nutrition();
	n.energy = '275cal';
	n.protein.v = '32.9g';
	n.fat.v = '16.2g';
	n.sfat.v = '3.2g';
	n.chol.v = '140mg';
	n.carbs.v = '1.1g';
	n.Na.v = '918mg';
n.show();
	


