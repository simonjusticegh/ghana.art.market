import api from './api';

export const getProducts = async (keyword = '', pageNumber = 1, category = '') => {
  const { data } = await api.get(
    `/products?keyword=${keyword}&pageNumber=${pageNumber}&category=${category}`
  );
  return data;
};

export const getProductDetails = async (id) => {
  const { data } = await api.get(`/products/${id}`);
  return data;
};
