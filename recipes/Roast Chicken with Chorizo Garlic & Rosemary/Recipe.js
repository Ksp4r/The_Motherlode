const recipeData = {"title":"Roast Chicken with Chorizo Garlic & Rosemary","version":"2.4.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 2.4.0






h = new header(`Roast Chicken with Chorizo Garlic & Rosemary`);
	h.add('The chorizo, lemon and rosemary create a wonderful gravy of buttery golden juices; with the potatoes and garlic, it really is a delicious one-pot recipe.');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','Your Life Choices');

i = new ingredient();
	i.add(1, ' whole chicken','~1.5kg');
	i.add(100, 'g unsalted butter','softened');
	i.add(6, ' rashers streaky bacon');
	i.add(2, ' lemons','halved');
	i.add(8, ' sprigs rosemary');
	i.add(12, ' cloves garlic','whole and unpeeled');
	i.add(2, ' tbsp olive oil');
	i.add(300, 'g chorizo','thickly sliced');
	i.add(500, 'g small new potatoes','whole');
	i.add('Sea salt and ground black pepper','to taste');

m = new method();
	m.add('Preheat the oven to 200&deg;C. Place the chicken in an oven-to-table roasting dish. Rub the breasts and legs with the butter, season with sea salt and freshly ground black pepper, then place the streaky bacon over the breasts of the chicken. <note-ref>This protects the breast meat for the first part of the cooking, keeping the meat moist and adding delicious flavour. The crispy bacon becomes the cook’s perk.</note-ref>');
	m.add('Place the lemon halves and most of the rosemary in the cavity. Arrange the garlic cloves around the chicken in the dish, then drizzle the whole chicken with the olive oil. Roast in the oven for 15–20 minutes until the bacon is crispy.');
	m.add('Remove the dish from the oven, remove the bacon and set aside. Baste the chicken with the buttery and lemony juices, then arrange the slices of chorizo and small potatoes around the chicken with the remaining rosemary sprigs. Return to the oven to roast for 45 minutes to 1 hour until the chicken is golden brown and the juices run clear. <note-ref>Test by inserting a skewer into a leg.</note-ref>');
	m.add('Remove from the oven and allow to rest for 10 minutes. Carve and serve with the buttery, golden juices, roasted potatoes and chorizo, accompanied by greens or a green salad.');


