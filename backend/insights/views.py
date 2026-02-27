from rest_framework import viewsets
from rest_framework.response import Response
from rest_framework.decorators import action
from django.db.models import Count, Avg, Min, Max
from .models import Insight
from .serializers import InsightSerializer

class InsightViewSet(viewsets.ReadOnlyModelViewSet):
    """
    API endpoint that allows insights to be viewed and filtered.
    """
    queryset = Insight.objects.all()
    serializer_class = InsightSerializer

    def get_queryset(self):
        """
        Optionally restricts the returned insights based on filtering parameters.
        """
        queryset = Insight.objects.all()
        
        # Extract query parameters
        end_year = self.request.query_params.get('end_year')
        topic = self.request.query_params.get('topic')
        sector = self.request.query_params.get('sector')
        region = self.request.query_params.get('region')
        pestle = self.request.query_params.get('pestle')
        source = self.request.query_params.get('source')
        country = self.request.query_params.get('country')
        city = self.request.query_params.get('city')
        
        # Apply filters if parameters are present
        if end_year:
            queryset = queryset.filter(end_year=end_year)
        if topic:
            queryset = queryset.filter(topic__icontains=topic)
        if sector:
            queryset = queryset.filter(sector__icontains=sector)
        if region:
            queryset = queryset.filter(region__icontains=region)
        if pestle:
            queryset = queryset.filter(pestle__icontains=pestle)
        if source:
            queryset = queryset.filter(source__icontains=source)
        if country:
            queryset = queryset.filter(country__icontains=country)
        if city:
            queryset = queryset.filter(city__icontains=city)
            
        return queryset

    @action(detail=False, methods=['get'])
    def filters(self, request):
        """
        Return unique values for filters to populate dropdowns in frontend
        """
        data = {
            'end_years': Insight.objects.exclude(end_year__isnull=True).values_list('end_year', flat=True).distinct().order_by('end_year'),
            'topics': Insight.objects.exclude(topic='').values_list('topic', flat=True).distinct().order_by('topic'),
            'sectors': Insight.objects.exclude(sector='').values_list('sector', flat=True).distinct().order_by('sector'),
            'regions': Insight.objects.exclude(region='').values_list('region', flat=True).distinct().order_by('region'),
            'pestles': Insight.objects.exclude(pestle='').values_list('pestle', flat=True).distinct().order_by('pestle'),
            'sources': Insight.objects.exclude(source='').values_list('source', flat=True).distinct().order_by('source'),
            'countries': Insight.objects.exclude(country='').values_list('country', flat=True).distinct().order_by('country'),
        }
        return Response(data)

    @action(detail=False, methods=['get'])
    def statistics(self, request):
        """
        Return aggregated statistics for dashboard
        """
        # Apply same filters as main list
        queryset = self.get_queryset()
        
        stats = {
            'total_records': queryset.count(),
            'avg_intensity': queryset.aggregate(Avg('intensity'))['intensity__avg'],
            'avg_likelihood': queryset.aggregate(Avg('likelihood'))['likelihood__avg'],
            'avg_relevance': queryset.aggregate(Avg('relevance'))['relevance__avg'],
            'by_sector': queryset.values('sector').annotate(
                count=Count('id'), 
                avg_intensity=Avg('intensity')
            ).order_by('-avg_intensity')[:10],
            'by_topic': queryset.values('topic').annotate(count=Count('id')).order_by('-count')[:10],
            'by_country': queryset.values('country').annotate(count=Count('id')).order_by('-count')[:10],
            'by_region': queryset.values('region').annotate(count=Count('id')).order_by('-count')[:10],
            'by_pestle': queryset.values('pestle').annotate(count=Count('id')).order_by('-count')[:10],
        }
        return Response(stats)
