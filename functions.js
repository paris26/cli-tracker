export const getUniqueID = (initialValue = 0) => {
  let counter = initialValue;

  return function () {
    counter += 1;
    return counter;
  };
};
