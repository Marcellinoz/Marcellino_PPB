import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../models/task.dart';
import '../services/auth_service.dart';
import 'task_detail_screen.dart';

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  final List<Task> _tasks = [
    Task(
      id: '1',
      title: 'Review laporan mingguan',
      description: 'Periksa data operasional dan kirim ke manajemen',
      status: 'pending',
      dueDate: DateTime(2026, 1, 10),
    ),
    Task(
      id: '2',
      title: 'Audit aset kantor',
      description: 'Pastikan semua aset tercatat dan dalam kondisi baik',
      status: 'in-progress',
      dueDate: DateTime(2026, 1, 12),
    ),
    Task(
      id: '3',
      title: 'Pelatihan tim baru',
      description: 'Jadwalkan sesi orientasi untuk anggota tim baru',
      status: 'completed',
      dueDate: DateTime(2026, 1, 8),
    ),
  ];

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Anda punya 2 tugas baru hari ini!')),
      );
    });
  }

  @override
  Widget build(BuildContext context) {
    final authService = Provider.of<AuthService>(context, listen: false);
    final name = authService.currentUser?['name'] ?? 'User';

    return Scaffold(
      appBar: AppBar(
        title: Text('Halo, $name'),
        actions: [
          IconButton(
            onPressed: () => Navigator.pushNamed(context, '/profile'),
            icon: const Icon(Icons.person),
          ),
        ],
      ),
      body: Padding(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const Text('Tugas Hari Ini', style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold)),
            const SizedBox(height: 16),
            Expanded(
              child: ListView.builder(
                itemCount: _tasks.length,
                itemBuilder: (context, index) {
                  final task = _tasks[index];
                  return Card(
                    margin: const EdgeInsets.only(bottom: 12),
                    child: ListTile(
                      title: Text(task.title),
                      subtitle: Text(task.description),
                      trailing: Text(
                        task.status == 'completed' ? '✓ Selesai' : task.status,
                        style: TextStyle(
                          color: task.status == 'completed' ? Colors.green : Colors.orange,
                          fontWeight: FontWeight.bold,
                        ),
                      ),
                      onTap: () {
                        Navigator.push(
                          context,
                          MaterialPageRoute(
                            builder: (context) => TaskDetailScreen(task: task),
                          ),
                        );
                      },
                    ),
                  );
                },
              ),
            ),
          ],
        ),
      ),
    );
  }
}