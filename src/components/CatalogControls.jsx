import { Box, FormControl, InputLabel, MenuItem, Select, TextField } from '@mui/material';
import { categories } from '../utils/productUtils.js';

export default function CatalogControls({ search, category, sort, onSearch, onCategory, onSort }) {
  return (
    <Box
      component="section"
      aria-label="Управление каталогом"
      sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 2, mb: 3 }}
    >
      <TextField
        id="catalog-search"
        label="Поиск товара"
        type="search"
        placeholder="Введите название товара"
        value={search}
        onChange={(event) => onSearch(event.target.value)}
        fullWidth
      />
      <FormControl fullWidth>
        <InputLabel id="category-filter-label">Категория</InputLabel>
        <Select id="category-filter" labelId="category-filter-label" label="Категория" value={category} onChange={(event) => onCategory(event.target.value)}>
          <MenuItem value="all">Все категории</MenuItem>
          {Object.entries(categories).map(([id, title]) => <MenuItem key={id} value={id}>{title}</MenuItem>)}
        </Select>
      </FormControl>
      <FormControl fullWidth>
        <InputLabel id="sort-select-label">Сортировка</InputLabel>
        <Select id="sort-select" labelId="sort-select-label" label="Сортировка" value={sort} onChange={(event) => onSort(event.target.value)}>
          <MenuItem value="default">По умолчанию</MenuItem>
          <MenuItem value="price-asc">Сначала дешевле</MenuItem>
          <MenuItem value="price-desc">Сначала дороже</MenuItem>
          <MenuItem value="title-asc">По названию А–Я</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
}
