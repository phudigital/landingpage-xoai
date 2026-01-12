import React, { useState, useEffect } from 'react';
import { MessageCircle, ShoppingCart, User, LogOut, LogIn } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import pb from '../lib/pocketbase';
import Loading from '../components/Loading';
import Hero from '../components/Hero';
import ProductDetails from '../components/ProductDetails';
import Features from '../components/Features';
import EditModal from '../components/EditModal';

const Home = () => {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  useEffect(() => {
    // Check if user is logged in
    setIsAdmin(pb.authStore.isValid);

    // Fetch data
    fetchData();

    // Subscribe to auth changes
    const unsubscribe = pb.authStore.onChange(() => {
      setIsAdmin(pb.authStore.isValid);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      
      // Get the first active record
      const records = await pb.collection('mango_landing').getList(1, 1, {
        filter: 'is_active=true',
        sort: '-id'
      });

      if (records.items.length > 0) {
        setData(records.items[0]);
      } else {
        setError('Không tìm thấy dữ liệu');
      }
    } catch (err) {
      console.error('Error fetching data:', err);
      // Show detailed error
      const msg = err.data ? JSON.stringify(err.data) : (err.message || 'Lỗi không xác định');
      setError(`Lỗi kết nối: ${msg}`);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = (updatedData) => {
    setData(updatedData);
  };

  const handleLogout = () => {
    pb.authStore.clear();
    setIsAdmin(false);
  };

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-leaf-50 via-white to-mango-50">
        <div className="text-center">
          <div className="text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-red-600 mb-2">Lỗi</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={fetchData}
            className="btn-primary"
          >
            Thử lại
          </button>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-leaf-50 via-white to-mango-50">
        <div className="text-center">
          <div className="text-6xl mb-4">📭</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Chưa có dữ liệu</h2>
          <p className="text-gray-600">Vui lòng thêm dữ liệu vào PocketBase</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero 
        data={data} 
        isAdmin={isAdmin}
        onEdit={() => setShowEditModal(true)}
      />

      {/* Product Details */}
      <ProductDetails data={data} />

      {/* Features */}
      <Features />

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-br from-mango-500 to-mango-600 text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Đặt Hàng Ngay Hôm Nay!
          </h2>
          <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-2xl mx-auto">
            Liên hệ với chúng tôi để được tư vấn và đặt hàng
          </p>
          <a
            href={data.cta_link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-white text-mango-600 px-10 py-5 rounded-full font-bold text-xl shadow-2xl hover:shadow-white/50 hover:scale-105 transition-all duration-300"
          >
            <MessageCircle className="w-6 h-6" />
            Liên Hệ Zalo
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-leaf-900 text-white py-8">
        <div className="container-custom text-center">
          <p className="text-leaf-200">
            &copy; 2026 Xoài Cao Lãnh. Design by{' '}
            <a 
              href="https://phudigital.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-mango-400 hover:text-mango-300 font-semibold transition-colors"
            >
              Phú Digital
            </a>
          </p>
        </div>
      </footer>

      {/* Edit Modal */}
      <EditModal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        data={data}
        onSave={handleSave}
      />

      {/* Admin Toggle Button */}
      <div className="fixed bottom-6 right-6 z-40">
        {isAdmin ? (
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 group"
            title="Đăng xuất"
          >
            <LogOut className="w-6 h-6" />
            <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-gray-900 text-white px-3 py-1 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
              Đăng xuất
            </span>
          </button>
        ) : (
          <button
            onClick={() => navigate('/login')}
            className="bg-leaf-500 hover:bg-leaf-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 group"
            title="Đăng nhập quản trị"
          >
            <User className="w-6 h-6" />
            <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-gray-900 text-white px-3 py-1 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
              Đăng nhập
            </span>
          </button>
        )}
      </div>
    </div>
  );
};

export default Home;
