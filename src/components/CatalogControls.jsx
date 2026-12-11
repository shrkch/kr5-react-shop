import { Button, FormControl, InputLabel, MenuItem, Select, Stack, TextField } from '@mui/material';
import { categories } from '../utils/productUtils.js';

export default function CatalogControls({ search, category, sort, onSearch, onCategory, onSort, onReset }) {
  return (
    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ p: 2, bgcolor: 'background.paper', border: 1, borderColor: 'divider', borderRadius: 2 }}>
      <TextField
        id="catalog-search"
        label="Поиск по названию"
        type="search"
        size="small"
        value={search}
        onChange={(event) => onSearch(event.target.value)}
        sx={{ flex: 1 }}
      />
      <FormControl size="small" sx={{ minWidth: { sm: 180 } }}>
        <InputLabel id="category-label">Категория</InputLabel>
        <Select labelId="category-label" label="Категория" value={category} onChange={(event) => onCategory(event.target.value)}>
          <MenuItem value="all">Все категории</MenuItem>
          {Object.entries(categories).map(([id, title]) => <MenuItem key={id} value={id}>{title}</MenuItem>)}
        </Select>
      </FormControl>
      <FormControl size="small" sx={{ minWidth: { sm: 175 } }}>
        <InputLabel id="sort-label">Сортировка</InputLabel>
        <Select labelId="sort-label" label="Сортировка" value={sort} onChange={(event) => onSort(event.target.value)}>
          <MenuItem value="default">По умолчанию</MenuItem>
          <MenuItem value="price-asc">Сначала дешевле</MenuItem>
          <MenuItem value="price-desc">Сначала дороже</MenuItem>
          <MenuItem value="title-asc">По названию А–Я</MenuItem>
        </Select>
      </FormControl>
      <Button onClick={onReset} disabled={!search && category === 'all' && sort === 'default'}>Сбросить</Button>
    </Stack>
  );
}
