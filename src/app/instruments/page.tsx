import { createClient } from '@/lib/supabase/server';
import { Box, Typography, Paper, List, ListItem, ListItemText } from '@mui/material';
import { Grid } from '@mui/material';
import type { Instrument } from '@/lib/supabase/types';

export default async function InstrumentsPage() {
  const supabase = await createClient();
  
  let instruments: Instrument[] = [];
  let error: string | null = null;

  try {
    const { data, error: fetchError } = await supabase
      .from('instruments')
      .select('*')
      .order('id', { ascending: true });

    if (fetchError) {
      error = fetchError.message;
    } else {
      instruments = data || [];
    }
  } catch (err) {
    error = err instanceof Error ? err.message : 'Unknown error';
  }

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Instruments
      </Typography>
      
      <Grid container spacing={2}>
        <Grid size={12}>
          <Paper sx={{ p: 2 }}>
            {error ? (
              <Box>
                <Typography variant="h6" color="error" gutterBottom>
                  Error loading instruments:
                </Typography>
                <Typography color="error">
                  {error}
                </Typography>
                <Typography variant="body2" sx={{ mt: 2 }}>
                  Please make sure you have:
                </Typography>
                <List dense>
                  <ListItem>
                    <ListItemText primary="1. Created the instruments table in Supabase" />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="2. Enabled Row Level Security with public read policy" />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="3. Run the SQL script: sql/create_instruments_table.sql" />
                  </ListItem>
                </List>
              </Box>
            ) : instruments.length > 0 ? (
              <Box>
                <Typography variant="h6" gutterBottom>
                  Connected to Supabase! Found {instruments.length} instruments:
                </Typography>
                <List>
                  {instruments.map((instrument) => (
                    <ListItem key={instrument.id} divider>
                      <ListItemText 
                        primary={instrument.name}
                        secondary={`ID: ${instrument.id}`}
                      />
                    </ListItem>
                  ))}
                </List>
              </Box>
            ) : (
              <Box>
                <Typography variant="h6" gutterBottom>
                  Connected to Supabase, but no instruments found.
                </Typography>
                <Typography variant="body2">
                  Please run the SQL script in sql/create_instruments_table.sql to create sample data.
                </Typography>
              </Box>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}