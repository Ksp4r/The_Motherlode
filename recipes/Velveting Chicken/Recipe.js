const recipeData = {"title":"Velveting Chicken","version":"1.0.0","type":"Method","meal":["Method"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






new header(`Velveting Chicken`,`Method`,`Ever notice how the chicken in stir fries at your favourite Chinese restaurant is incredibly tender, and how it's just never as good at home? It's because the chicken breast is tenderised, a method called "velveting chicken". Use this for the juiciest chicken breast you'll ever have in stir fries and noodles!`);

i = new info('Prep Time', '5 min');

i = new info('Marinating Time:', '20 min');

i = new serving('Yield', 3, 'Serves');

i = new info('Derivative', 'RecipeTin Eats');

i = new ingredient('');
	i.add(250, 'g chicken breast slices<note-ref>, or bite sized pieces, note 5');
	i.add(0.75, ' tsp baking soda<note-ref>, note 4');

m = new method('');
	m.add('Place chicken in a bowl and sprinkle baking soda all over the surface.');
	m.add('Toss with fingers to coat as evenly as possible.');
	m.add('Refrigerate, 20 minutes for slices, 30 minutes for bite size pieces.');
	m.add('Rinse well in colander to remove baking soda.');
	m.add('Shake off then pat away excess water.<note-ref> Doesn\'t need to be 100% dry.');
	m.add('Use as directed in chosen recipe - stir fries and noodles. Can be marinated, cooked on the stove, deep fried or simmered in broth.');

n = new notes();
	n.add('I\'ve left chicken marinating for almost 1 hour and it\'s been fine. A bit more soft that I\'d like, but it wasn\'t too soft.');
	n.add('I only tenderise breast and tenderloin. I don\'t think chicken thigh needs it, it\'s juicy enough as it is.');

n.label('Storage:');
	n.add('While I can\'t prove this definitely, I feel like the shelf life of the raw chicken is shortened slightly. I like to use it within 24 hours - or freeze it.');

n.label('Different Chicken weights:');
	n.add('3 tsp baking soda per 1kg of chicken used. Ok not to be 100% accurate, +/- &frac14; tsp or so is fine.');

n.label('Only use slices/bite sized pieces:');
	n.add('This method of tenderising chicken is suitable for sliced or small bite size pieces of chicken, not a whole breast or thigh fillet.');
	n.add('The baking soda is too strong and will over tenderise the outside before the inside is tenderised.');


